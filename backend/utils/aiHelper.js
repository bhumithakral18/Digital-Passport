const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

exports.getAIGuidance = async (issueDescription) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze this technical issue description and provide brief, safe troubleshooting guidance and summary: "${issueDescription}"`,
    });
    return response.text;
  } catch (error) {
    console.error('Gemini API Error:', error);
    return 'AI guidance currently unavailable. Request forwarded directly.';
  }
};