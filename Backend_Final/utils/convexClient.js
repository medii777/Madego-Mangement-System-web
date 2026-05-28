import 'dotenv/config';
import { ConvexHttpClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';

const CONVEX_API_URL = process.env.CONVEX_API_URL || '';
const CONVEX_API_KEY = process.env.CONVEX_API_KEY || '';

const fetchImpl = globalThis.fetch;
if (!fetchImpl) {
  throw new Error(
    'Global fetch is not available. Please run this project on Node 18+ or provide a fetch implementation.',
  );
}

async function sendToConvex(collection, doc) {
  if (!CONVEX_API_URL) {
    console.log('Convex not configured, skipping convex sync');
    return null;
  }

  try {
    const res = await fetchImpl(`${CONVEX_API_URL}/sync/${collection}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CONVEX_API_KEY,
      },
      body: JSON.stringify(doc),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error('Convex sync failed:', res.status, text);
      return null;
    }

    const data = await res.json();
    return data;
  } catch (err) {
    console.error('Convex sync error:', err.message);
    return null;
  }
}

async function queryConvex(functionName) {
  console.log('convexClient.queryConvex: CONVEX_API_URL=', CONVEX_API_URL ? '[configured]' : '[missing]');
  if (!CONVEX_API_URL) {
    console.log('Convex not configured, skipping Convex query');
    return null;
  }

  try {
    console.log('queryConvex: calling', functionName);
    const client = new ConvexHttpClient(CONVEX_API_URL, { fetch: fetchImpl });
    const result = await client.query(functionName);
    console.log('queryConvex: received result type', Array.isArray(result) ? 'array' : typeof result);
    return result;
  } catch (err) {
    console.error('Convex query failed:', err.message || err);
    return null;
  }
}

export { sendToConvex, queryConvex };
