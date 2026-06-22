exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method not allowed' };

  let body;
  try { body = JSON.parse(event.body); }
  catch { return { statusCode: 400, body: 'Invalid JSON' }; }

  const { apiKey, prompt } = body;
  if (!apiKey || !prompt) return { statusCode: 400, body: 'Missing apiKey or prompt' };

  try {
    const res = await fetch('https://api.bfl.ai/v1/flux-2-klein-4b', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-key': apiKey
      },
      body: JSON.stringify({
        prompt,
        width: 1024,
        height: 768,
        steps: 4,
        output_format: 'png'
      })
    });

    const data = await res.json();
    return { statusCode: res.status, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
