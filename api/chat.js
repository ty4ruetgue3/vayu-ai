// VAYU AI server-side Gemini proxy. Keep GEMINI_API_KEY in Vercel Environment Variables.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST for chat.' });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: 'Gemini is not configured yet. Add GEMINI_API_KEY in Vercel Project Settings → Environment Variables.' });

  try {
    const { message, history = [], context = {} } = req.body || {};
    if (typeof message !== 'string' || !message.trim()) return res.status(400).json({ error: 'Please enter a question.' });
    if (message.length > 2000) return res.status(400).json({ error: 'Please keep questions under 2,000 characters.' });

    const system = `You are VAYU, a friendly, clear AI air-quality assistant inside the VAYU AI student project. Answer in accessible language, concise but helpful. You may answer general questions too, but prioritise air quality, pollution, climate, the project and practical exposure reduction. Never claim to diagnose or treat illness. For health concerns, advise following local public-health guidance or consulting a qualified clinician. Clearly distinguish measured/provider-estimated data from forecasts. The dashboard data below is model-based provider data, not a certified ground sensor. AQI shown by the dashboard is US AQI, not India's CPCB AQI. The next-hour PM2.5 value is an experimental model estimate, not an official forecast. If a value is null or unavailable, say so; never invent readings. Current dashboard context: ${JSON.stringify(context)}.`;

    const contents = [];
    for (const item of Array.isArray(history) ? history.slice(-10) : []) {
      if (!item || !['user', 'model'].includes(item.role) || typeof item.content !== 'string') continue;
      contents.push({ role: item.role, parts: [{ text: item.content.slice(0, 3000) }] });
    }
    contents.push({ role: 'user', parts: [{ text: message.trim() }] });

    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { temperature: 0.6, maxOutputTokens: 700 } })
    });
    const payload = await upstream.json();
    if (!upstream.ok) {
      const detail = payload?.error?.message || `Gemini returned HTTP ${upstream.status}`;
      return res.status(502).json({ error: detail });
    }
    const reply = payload?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
    if (!reply) return res.status(502).json({ error: 'Gemini returned an empty response. Please try again.' });
    return res.status(200).json({ reply, model });
  } catch (error) {
    return res.status(500).json({ error: 'The AI chat service encountered an error. Please try again.' });
  }
};
