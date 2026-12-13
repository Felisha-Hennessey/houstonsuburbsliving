// Runs automatically every time someone submits a form on the site (Netlify calls it).
// Netlify already emails the lead to Felisha; this also sends it to HubSpot as a contact.
// It does nothing until HUBSPOT_PORTAL_ID and HUBSPOT_FORM_ID are set in Netlify's
// environment variables (see README, "Connect HubSpot").

export default async (req) => {
  const portal = process.env.HUBSPOT_PORTAL_ID;
  const formId = process.env.HUBSPOT_FORM_ID;
  if (!portal || !formId) return new Response('HubSpot not connected yet');

  const { payload } = await req.json();
  const d = payload?.data ?? {};
  const list = (v) => (Array.isArray(v) ? v.join(', ') : v);

  // Everything that isn't a standard contact field goes into the message, so nothing is lost.
  const details = [
    ['Form', payload?.form_name],
    ['Came from', d.source],
    ['Quiz match', d.match],
    ['Moving from', d.moving_from],
    ['Timeline', d.timeline],
    ['Budget', d.budget],
    ['Towns', list(d.towns)],
    ['Quiz: priority', d.priority],
    ['Quiz: home', d.home],
    ['Quiz: weekend', d.weekend],
    ['Quiz: commute', d.commute],
    ['Their note', d.message],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');

  const fields = [
    ['email', d.email],
    ['firstname', d.first_name],
    ['lastname', d.last_name],
    ['phone', d.phone],
    ['message', details],
  ].filter(([, v]) => v).map(([name, value]) => ({ objectTypeId: '0-1', name, value: String(value) }));

  const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${portal}/${formId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields, context: { pageUri: payload?.data?.referrer || 'https://houstonsuburbsliving.com', pageName: d.source || payload?.form_name } }),
  });
  if (!res.ok) console.error('HubSpot rejected the lead:', res.status, await res.text());
  return new Response('ok');
};
