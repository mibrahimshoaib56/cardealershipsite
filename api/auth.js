export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const expected = process.env.ADMIN_PASSCODE || 'PRESTIGE2026';

    if (body?.passcode === expected) {
      return res.status(200).json({ ok: true });
    }
    return res.status(401).json({ ok: false, error: 'Incorrect passcode' });
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid request' });
  }
}
