const Groq = require('groq-sdk');

async function extractClaims(text) {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
  });

  const prompt = `
Extract all factual, numerical, statistical, financial, economic, scientific, or historical claims from the text.

Rules:
- Return only factual claims
- Ignore opinions
- Return JSON object with a 'claims' array
- Keep claims concise

Format:
{
  "claims": [
    {
      "claim": "India GDP growth in 2025 was 15%"
    }
  ]
}

Text to analyze:
${text}
  `;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.5,
      max_tokens: 2000
    });

    const resultString = response.choices[0].message.content;
    const parsed = JSON.parse(resultString);
    
    return parsed.claims || [];

  } catch (error) {
    console.error("Error extracting claims with AI:", error);
    return [];
  }
}

module.exports = {
  extractClaims
};
