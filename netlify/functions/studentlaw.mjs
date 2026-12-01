import {getDatabase} from '@netlify/database';
import {createHandler} from '../../src/worker.js';
import {postgresBinding} from '../../src/postgres-db.js';

const handler = createHandler(async () => null);
let cachedDb = null;

function resolveDb(env) {
  if (cachedDb) return cachedDb;
  if (!env.NETLIFY_DB_URL) return null;
  try {
    const connection = getDatabase({connectionString: env.NETLIFY_DB_URL});
    cachedDb = postgresBinding(connection.pool);
  } catch {
    cachedDb = null;
  }
  return cachedDb;
}

export default async function (request, context) {
  const runtimeEnv = typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.toObject() : {...process.env};
  const db = resolveDb(runtimeEnv);
  const env = db ? {...runtimeEnv, DB: db} : runtimeEnv;
  return handler.fetch(request, env, {ip: context?.ip ?? ''});
}

export const config = {
  path: ['/api/*', '/auth/*', '/simulasi/*']
};
