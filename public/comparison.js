const plain=(...xs)=>xs.filter(Boolean).join(' ').normalize('NFKC').toLowerCase();
const ignored=new Set('aku saya mau apa apakah yang dari pada untuk kalau boleh bisa gimana dengan dalam cara dan atau ini itu ada sudah mahasiswa universitas telkom kampus studi program periode tahun aturan peraturan akademik semester fakultas sesuai masih perlu juga'.split(' '));
const words=s=>new Set((plain(s).match(/[\p{L}\p{N}]+/gu)??[]).filter(w=>w.length>2&&!ignored.has(w)&&!/^\d+$/.test(w)));
const privacy=/\b(?:pelindungan data pribadi|perlindungan data pribadi|privasi|data pribadi|pdp)\b/;
const inclusive=/\b(?:difabel|disabilitas|aksesibilitas|uld|akomodasi yang layak)\b/;
const focused=[
  [/\b(?:data pribadi|privasi|ktp|cctv|nomor rekening)\b|\b(?:sebar|disebar|dibagikan|memajang|diumumkan)\b.{0,52}\b(?:nama|tunggakan|kontak)\b|\b(?:nama|tunggakan|kontak)\b.{0,52}\b(?:disebar|dibagikan|dipajang)\b/,privacy],
  [inclusive,inclusive],
  [/\b(?:pengurangan|potongan|keringanan)\b.{0,34}\b(?:ukt|bpp|biaya kuliah|biaya pendidikan)\b|\b(?:ukt|bpp|biaya kuliah|biaya pendidikan)\b.{0,34}\b(?:potongan|keringanan|pengurangan)\b/,/\b(?:pengurangan biaya|potongan biaya|keringanan biaya|pembebasan biaya|potongan bpp|keringanan bpp|keringanan ukt)\b/],
];
const index=item=>plain(item.title,item.topic,item.tags,item.summary,item.requirement,...(item.evidence??[]).flatMap(e=>[e.location,e.tags]));
export function comparisonBasis(a,b,query='',evidence=[]) {
  if(!a||!b)return 'missing';
  const q=plain(query);
  if(!q)return 'manual';
  if(/\b(?:cuaca|suhu besok|kedai kopi|kafe depan kampus|pin atm|alamat rumah)\b/.test(q)&&!/\b(?:kontrak|pengaduan|pelanggaran|dasar hukum|pelindungan data)\b/.test(q))return 'weak';
  const need=focused.find(([intent])=>intent.test(q))?.[1];
  if(need&&(!need.test(index(a))||!need.test(index(b))))return 'weak';
  const aWords=words(a.title+' '+(a.tags||''));
  const bWords=words(b.title+' '+(b.tags||''));
  const shared=[...words(q)].some(t=>aWords.has(t)&&bWords.has(t));
  const linked=new Set(evidence.map(e=>e.sourceId));
  return shared||(linked.has(a.id)&&linked.has(b.id)&&a.topic&&a.topic===b.topic)?'related':'weak';
}
export function semesterMatch(source,student) {
  if(!source||!student)return '';
  if(/semua semester|semua jenjang/i.test(source))return 'Cakupan umum';
  const normalize=v=>({awal:'1',pertama:'1',kedua:'2',i:'1',ii:'2',iii:'3',iv:'4',v:'5',vi:'6',vii:'7',viii:'8'})[v]??v;
  const parse=v=>normalize(plain(v).match(/\bsemester\s+(awal|pertama|kedua|[ivx]+|\d+)(?![\p{L}\d])/u)?.[1]);
  const a=parse(source),b=parse(student);
  if(!a||!b||/\b(?:minimal|maksimal|setelah|selesai|hingga|tingkat|mulai)\b/.test(plain(source)))return 'Periksa syarat jenjang dan semester';
  return a===b?'Semester disebut sama':'Semester yang disebut berbeda';
}
