import { getSql, ensureSchema } from './_db.js';

export default async function handler(req, res) {
  try {
    const sql = getSql();
    await ensureSchema(sql);

    if (req.method === 'GET') {
      const rows = await sql`
        SELECT data FROM site_settings WHERE id = 'default' LIMIT 1
      `;
      return res.status(200).json(rows[0]?.data || null);
    }

    if (req.method === 'PUT' || req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      await sql`
        INSERT INTO site_settings (id, data)
        VALUES ('default', ${JSON.stringify(body)}::jsonb)
        ON CONFLICT (id) DO UPDATE
          SET data = EXCLUDED.data,
              updated_at = NOW()
      `;
      return res.status(200).json(body);
    }

    res.setHeader('Allow', 'GET, POST, PUT');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /settings error:', err);
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
