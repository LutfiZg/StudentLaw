const googleCallbackPath = '/auth/google/callback';
const googleLoginPath = '/auth/google';
const googleLogoutPath = '/auth/google/keluar';
const googleCookie = '__Host-studentlaw-google';
const googleFlowCookie = '__Host-studentlaw-google-flow';
const googleLoginRoles = new Set(['mahasiswa','editor','peninjau','administrator']);
const googleIssuer = 'https://accounts.google.com';
const googleKeysUrl = 'https://www.googleapis.com/oauth2/v3/certs';
const googleTokenUrl = 'https://oauth2.googleapis.com/token';
const googleIdentityEmpty = {id:'',email:'',name:'',authoritative:false};
const googleTextEncoder = new TextEncoder();
const googleTextDecoder = new TextDecoder();
const googleFlowAge = 600;
const googleSessionAge = 8 * 60 * 60;
let googlePublicKeys = {keys:[],until:0};

const googleSessionCookieName = config => config.localHttp ? 'studentlaw-google' : googleCookie;
const googleFlowCookieName = config => config.localHttp ? 'studentlaw-google-flow' : googleFlowCookie;

export function googleSettings(env) {
  try {
    const clientId = String(env.GOOGLE_CLIENT_ID ?? '').trim();
    const clientSecret = String(env.GOOGLE_CLIENT_SECRET ?? '').trim();
    const sessionSecret = String(env.GOOGLE_SESSION_SECRET ?? '').trim();
    const callback = new URL(env.GOOGLE_REDIRECT_URI);
    const localHttp = callback.protocol === 'http:' && ['localhost','127.0.0.1'].includes(callback.hostname);
    if (!/^[a-z0-9._-]+\.apps\.googleusercontent\.com$/i.test(clientId) || !clientSecret || sessionSecret.length < 32 ||
        (!localHttp && callback.protocol!=='https:') || callback.pathname!==googleCallbackPath || callback.search || callback.hash ||
        callback.username || callback.password) return null;
    return {clientId,clientSecret,sessionSecret,callback,localHttp};
  } catch { return null; }
}

function googleB64(bytes) {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}

function googleBytes(encoded) {
  if (!/^[a-zA-Z0-9_-]+$/.test(encoded)) throw new Error('Invalid encoding');
  return Uint8Array.from(atob(encoded.replace(/-/g,'+').replace(/_/g,'/')),char=>char.charCodeAt(0));
}

const googleDecode = value => JSON.parse(googleTextDecoder.decode(googleBytes(value)));
const googleRandom = () => googleB64(crypto.getRandomValues(new Uint8Array(32)));
const googleNow = () => Math.floor(Date.now()/1000);
const googleRole = value => googleLoginRoles.has(value) ? value : 'mahasiswa';

function googleCookieValue(request,key) {
  return (request.headers.get('cookie') ?? '').split(';').map(part=>part.trim())
    .find(part=>part.startsWith(key + '='))?.slice(key.length+1) ?? '';
}

async function googleHmac(config,usages) {
  return crypto.subtle.importKey('raw',googleTextEncoder.encode(config.sessionSecret),{name:'HMAC',hash:'SHA-256'},false,usages);
}

async function googleSeal(config,purpose,claims,age) {
  const body = googleB64(googleTextEncoder.encode(JSON.stringify({...claims,aud:config.clientId,exp:googleNow()+age})));
  const signature = await crypto.subtle.sign('HMAC',await googleHmac(config,['sign']),googleTextEncoder.encode(purpose + '.' + body));
  return body + '.' + googleB64(new Uint8Array(signature));
}

async function googleUnseal(config,purpose,cookie) {
  if (!cookie || cookie.length > 4096) return null;
  try {
    const [body,signature,extra] = cookie.split('.');
    if (!body || !signature || extra!==undefined || !await crypto.subtle.verify('HMAC',
      await googleHmac(config,['verify']),googleBytes(signature),googleTextEncoder.encode(purpose + '.' + body))) return null;
    const decoded = googleDecode(body);
    return decoded.aud===config.clientId && Number.isInteger(decoded.exp) && decoded.exp>googleNow() ? decoded : null;
  } catch { return null; }
}

export async function googleSessionIdentity(request,config) {
  const claims = await googleUnseal(config,'session',googleCookieValue(request,googleSessionCookieName(config)));
  if (!claims?.sub || !claims?.email) return googleIdentityEmpty;
  return {id:'google:' + claims.sub,email:claims.email,name:claims.name,authoritative:claims.authoritative===true};
}

async function googleSigningKey(kid) {
  const now = Date.now();
  const cached = googlePublicKeys.until>now ? googlePublicKeys.keys.find(key=>key.kid===kid) : null;
  if (cached) return cached;
  const response = await fetch(googleKeysUrl,{signal:AbortSignal.timeout(6500),redirect:'manual',headers:{Accept:'application/json'}});
  if (!response.ok) throw new Error('Unable to load signing keys');
  const result = await response.json();
  if (!Array.isArray(result.keys)) throw new Error('Invalid signing keys');
  const maxAge = Number(response.headers.get('cache-control')?.match(/max-age=(\d+)/i)?.[1] ?? 300);
  googlePublicKeys = {keys:result.keys,until:now + Math.min(maxAge,3600)*1000};
  return result.keys.find(key=>key.kid===kid);
}

async function verifyGoogleToken(token,config,nonce) {
  if (typeof token!=='string' || token.length>8192) throw new Error('Missing identity token');
  const [head,body,signature,extra] = token.split('.');
  if (!head || !body || !signature || extra!==undefined) throw new Error('Invalid identity token');
  const header = googleDecode(head);
  const claims = googleDecode(body);
  const now = googleNow();
  if (header.alg!=='RS256' || !/^[\w-]{1,160}$/.test(header.kid ?? '') ||
    ![googleIssuer,'accounts.google.com'].includes(claims.iss) || claims.aud!==config.clientId ||
    (claims.azp && claims.azp!==config.clientId) || claims.nonce!==nonce ||
    !Number.isInteger(claims.exp) || claims.exp<=now ||
    !Number.isInteger(claims.iat) || claims.iat>now+60 || claims.iat<now-googleFlowAge-60 ||
    !/^[\w.-]{1,255}$/.test(claims.sub ?? '') || claims.email_verified!==true ||
    typeof claims.email!=='string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(claims.email) || claims.email.length>254) {
    throw new Error('Invalid Google claims');
  }
  const jwk = await googleSigningKey(header.kid);
  if (jwk?.kty!=='RSA' || (jwk.use && jwk.use!=='sig') || (jwk.alg && jwk.alg!=='RS256')) throw new Error('Invalid signing key');
  const key = await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,googleBytes(signature),googleTextEncoder.encode(head + '.' + body))) {
    throw new Error('Invalid token signature');
  }
  const email = claims.email.toLowerCase();
  const hostedDomain = typeof claims.hd==='string' && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(claims.hd);
  return {sub:claims.sub,email,name:typeof claims.name==='string'?claims.name.trim().slice(0,80):'',
    authoritative:email.endsWith('@gmail.com') || Boolean(hostedDomain)};
}

function googleCookieHeader(name,value,maxAge,secure = true) {
  return name + '=' + value + '; Path=/; Max-Age=' + maxAge + (secure ? '; Secure' : '') + '; HttpOnly; SameSite=Lax';
}

function googleRedirect(location,cookies = []) {
  const headers = new Headers({'Location':location,'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'});
  for (const cookie of cookies) headers.append('Set-Cookie',cookie);
  return new Response(null,{status:303,headers});
}

export async function handleGoogleAuth(request,env) {
  const url = new URL(request.url);
  const config = googleSettings(env);
  const role = googleRole(url.searchParams.get('peran'));
  if (!config || config.callback.origin!==url.origin) return googleRedirect('/masuk?peran=' + role + '&status=google-belum-aktif');
  const sessionKey = googleSessionCookieName(config);
  const flowKey = googleFlowCookieName(config);
  const secureCookie = !config.localHttp;
  if (url.pathname===googleLogoutPath) {
    if (request.method!=='POST') return new Response(null,{status:405,headers:{Allow:'POST','Cache-Control':'no-store'}});
    if (request.headers.get('origin')!==url.origin) return new Response(null,{status:403,headers:{'Cache-Control':'no-store'}});
    return googleRedirect('/',[googleCookieHeader(sessionKey,'',0,secureCookie),googleCookieHeader(flowKey,'',0,secureCookie)]);
  }
  if (request.method!=='GET') return new Response(null,{status:405,headers:{Allow:'GET','Cache-Control':'no-store'}});
  if (url.pathname===googleLoginPath) {
    const state = googleRandom();
    const nonce = googleRandom();
    const verifier = googleRandom();
    const challenge = googleB64(new Uint8Array(await crypto.subtle.digest('SHA-256',googleTextEncoder.encode(verifier))));
    const stored = await googleSeal(config,'flow',{state,nonce,verifier,role},googleFlowAge);
    const address = new URL('/o/oauth2/v2/auth',googleIssuer);
    address.search = new URLSearchParams({client_id:config.clientId,redirect_uri:config.callback.href,response_type:'code',
      scope:'openid email profile',state,nonce,code_challenge:challenge,code_challenge_method:'S256',prompt:'select_account'});
    return googleRedirect(address.href,[googleCookieHeader(flowKey,stored,googleFlowAge,secureCookie)]);
  }
  if (url.pathname!==googleCallbackPath) return new Response(null,{status:404,headers:{'Cache-Control':'no-store'}});

  const clearFlow = googleCookieHeader(flowKey,'',0,secureCookie);
  const flow = await googleUnseal(config,'flow',googleCookieValue(request,flowKey));
  const code = url.searchParams.get('code');
  const callbackRole = googleRole(flow?.role);
  const failed = () => googleRedirect('/masuk?peran=' + callbackRole + '&status=google-gagal',[clearFlow]);
  if (!flow || flow.state!==url.searchParams.get('state') || !code || code.length>2500 || url.searchParams.has('error')) return failed();
  try {
    const exchange = await fetch(googleTokenUrl,{method:'POST',redirect:'manual',signal:AbortSignal.timeout(8500),
      headers:{Accept:'application/json','Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({code,client_id:config.clientId,client_secret:config.clientSecret,redirect_uri:config.callback.href,
        grant_type:'authorization_code',code_verifier:flow.verifier})});
    if (!exchange.ok) return failed();
    const token = await exchange.json();
    const identity = await verifyGoogleToken(token.id_token,config,flow.nonce);
    const session = await googleSeal(config,'session',identity,googleSessionAge);
    return googleRedirect('/masuk/lanjut?peran=' + callbackRole,[clearFlow,googleCookieHeader(sessionKey,session,googleSessionAge,secureCookie)]);
  } catch { return failed(); }
}
