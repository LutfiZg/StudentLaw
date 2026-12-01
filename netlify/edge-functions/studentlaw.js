import {createHandler} from '../../src/worker.js';

const handler = createHandler(async () => null);

export default async function (request, context) {
  const env = typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.toObject() : {};
  return handler.fetch(request, env, context);
}
