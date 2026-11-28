const { GoogleGenAI } = require('@google/genai');

const buildFallbackGuidance = (issue, domain, role) => ({
  summary: `Guidance prepared for ${role} under ${domain} regarding: ${issue}`,
  category: domain || 'General',
  nextSteps: [
    'Review required identity and supporting documents carefully.',
    'Verify all submitted details match official records before proceeding.',
    'Follow the standard Digital Passport verification workflow step by step.',
  ],
  checklist: [
    'Valid government or academic ID ready',
    'Clear and legible document scans available',
    'Accurate contact and application details confirmed',
  ],
  source: 'fallback',
});

const guideIssue = async (req, res) => {
  try {
    const { issue, domain = 'General', role = 'User' } = req.body || {};

    if (!issue || !String(issue).trim()) {
      return res.status(400).json({ message: 'Issue description is required' });
    }

    const cleanIssue = String(issue).trim();
    const cleanDomain = String(domain || 'General').trim();
    const cleanRole = String(role || 'User').trim();

    if (!process.env.GEMINI_API_KEY) {
      return res.json({ guidance: buildFallbackGuidance(cleanIssue, cleanDomain, cleanRole) });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `You are an assistant for the Digital Passport platform.
Role: ${cleanRole}
Domain: ${cleanDomain}
Issue: ${cleanIssue}

Return a valid JSON object with:
- summary (string)
- category (string)
- nextSteps (array of 3 short strings)
- checklist (array of 3 short strings)`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });

      const rawText = String(response?.text || '').trim();
      const cleanedText = rawText
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```$/i, '')
        .trim();

      if (cleanedText) {
        const parsed = JSON.parse(cleanedText);
        return res.json({
          guidance: {
            summary: parsed.summary || buildFallbackGuidance(cleanIssue, cleanDomain, cleanRole).summary,
            category: parsed.category || cleanDomain,
            nextSteps: Array.isArray(parsed.nextSteps) && parsed.nextSteps.length
              ? parsed.nextSteps
              : buildFallbackGuidance(cleanIssue, cleanDomain, cleanRole).nextSteps,
            checklist: Array.isArray(parsed.checklist) && parsed.checklist.length
              ? parsed.checklist
              : buildFallbackGuidance(cleanIssue, cleanDomain, cleanRole).checklist,
            source: 'gemini',
          },
        });
      }
    } catch (_) {
      // Fall through to instant clean fallback
    }

    return res.json({ guidance: buildFallbackGuidance(cleanIssue, cleanDomain, cleanRole) });
  } catch (error) {
    return res.status(500).json({
      message: 'Unexpected server error in AI guidance',
      error: error?.message || String(error),
    });
  }
};

module.exports = { guideIssue };