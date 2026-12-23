// Vercel serverless proxy: keeps the Pexels key off the client.
// Set the PEXELS_API_KEY environment variable in your Vercel project.
export default async function handler(req, res) {
  const { query = '', per_page = '8', orientation = 'landscape' } = req.query;
  if (!process.env.PEXELS_API_KEY || !query) return res.status(400).json({ error: 'Missing key or query' });
  const qs = new URLSearchParams({ query: String(query).slice(0, 80), per_page: String(Math.min(Number(per_page) || 8, 15)), orientation });
  const r = await fetch(`https://api.pexels.com/v1/search?${qs}`, { headers: { Authorization: process.env.PEXELS_API_KEY } });
  if (r.ok) res.setHeader('Cache-Control', 's-maxage=86400');
  res.status(r.status).json(await r.json());
}
