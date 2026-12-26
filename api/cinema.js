import { getSql, ensureSchema } from './_db.js';

export default async function handler(req, res) {
  try {
    const sql = getSql();
    await ensureSchema(sql);

    if (req.method === 'GET') {
      const rows = await sql`
        SELECT data FROM cinema_videos
        ORDER BY sort_order ASC, created_at ASC
      `;
      return res.status(200).json(rows.map((r) => r.data));
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

      if (Array.isArray(body)) {
        await sql`DELETE FROM cinema_videos`;
        for (let i = 0; i < body.length; i++) {
          const item = body[i];
          await sql`
            INSERT INTO cinema_videos (id, data, sort_order)
            VALUES (${item.id}, ${JSON.stringify(item)}::jsonb, ${i})
            ON CONFLICT (id) DO UPDATE
              SET data = EXCLUDED.data,
                  sort_order = EXCLUDED.sort_order
          `;
        }
        return res.status(200).json({ ok: true, count: body.length });
      }

      if (!body?.id) {
        return res.status(400).json({ error: 'Video id is required' });
      }
      await sql`
        INSERT INTO cinema_videos (id, data, sort_order)
        VALUES (${body.id}, ${JSON.stringify(body)}::jsonb, 0)
        ON CONFLICT (id) DO UPDATE
          SET data = EXCLUDED.data
      `;
      return res.status(201).json(body);
    }

    if (req.method === 'DELETE') {
      const id = req.query?.id || (typeof req.body === 'string' ? JSON.parse(req.body)?.id : req.body?.id);
      if (!id) {
        return res.status(400).json({ error: 'Video id is required' });
      }
      await sql`DELETE FROM cinema_videos WHERE id = ${id}`;
      return res.status(200).json({ ok: true, id });
    }

    res.setHeader('Allow', 'GET, POST, PUT, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /cinema error:', err);
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
