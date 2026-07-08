// ==========================================================================
// Meta Conversions API — exécuté CÔTÉ SERVEUR (fonction Netlify).
// Reçoit les mêmes événements que le Pixel navigateur, avec le même event_id
// (déduplication). Le token secret n'existe QUE côté serveur, jamais exposé.
// Endpoint public : /api/capi  (redirigé vers /.netlify/functions/capi)
// ==========================================================================

const GRAPH_VERSION = 'v21.0';

export default async (req) => {
  if (req.method !== 'POST') {
    return json({ ok: false, error: 'method_not_allowed' }, 405);
  }

  const PIXEL_ID = process.env.META_PIXEL_ID || process.env.PUBLIC_META_PIXEL_ID;
  const TOKEN = process.env.META_CAPI_ACCESS_TOKEN;
  const TEST_CODE = process.env.META_CAPI_TEST_EVENT_CODE;

  // Si la CAPI n'est pas configurée, on ne bloque pas le site (le Pixel suffit).
  if (!PIXEL_ID || !TOKEN) {
    return json({ ok: false, reason: 'capi_not_configured' }, 200);
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const allowed = new Set(['Lead', 'Contact']);
  if (!body || !allowed.has(body.event_name) || !body.event_id) {
    return json({ ok: false, error: 'invalid_event' }, 400);
  }

  const ip = (req.headers.get('x-nf-client-connection-ip') ||
    req.headers.get('x-forwarded-for') || '').split(',')[0].trim();
  const ua = req.headers.get('user-agent') || undefined;

  // em/ph arrivent DÉJÀ hachés en SHA-256 depuis le navigateur.
  const ud = body.user_data || {};
  const user_data = {
    ...(ud.em ? { em: [ud.em] } : {}),
    ...(ud.ph ? { ph: [ud.ph] } : {}),
    ...(ip ? { client_ip_address: ip } : {}),
    ...(ua ? { client_user_agent: ua } : {}),
  };

  const payload = {
    data: [
      {
        event_name: body.event_name,
        event_time: Math.floor(Date.now() / 1000),
        event_id: body.event_id, // même id que le Pixel -> déduplication
        action_source: 'website',
        event_source_url: body.event_source_url,
        user_data,
        custom_data: body.custom_data || {},
      },
    ],
    ...(TEST_CODE ? { test_event_code: TEST_CODE } : {}),
  };

  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL_ID}/events?access_token=${encodeURIComponent(TOKEN)}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );
    const out = await res.json().catch(() => ({}));
    return json({ ok: res.ok, fb: out }, res.ok ? 200 : 502);
  } catch (e) {
    return json({ ok: false, error: 'fetch_failed' }, 502);
  }
};

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}
