import { getStore } from '@netlify/blobs';

const store = getStore({ name: 'mishkat-data' });

const emptyData = {
  hadiths: [],
  verses: [],
  phrases: [],
  duas: [],
  videos: [],
  favorites: [],
  khatm: [],
  shop: { owned: [] },
  athanFile: null
};

export async function handler(event) {
  const method = event.httpMethod || 'GET';

  if (method === 'GET') {
    try {
      const data = await store.getJSON('site-data');
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(data || emptyData)
      };
    } catch (error) {
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(emptyData)
      };
    }
  }

  if (method === 'PUT' || method === 'POST') {
    try {
      const payload = event.body ? JSON.parse(event.body) : emptyData;
      await store.setJSON('site-data', payload);
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ ok: true })
      };
    } catch (error) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ ok: false, error: 'Invalid JSON payload' })
      };
    }
  }

  return {
    statusCode: 405,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ ok: false, error: 'Method not allowed' })
  };
}
