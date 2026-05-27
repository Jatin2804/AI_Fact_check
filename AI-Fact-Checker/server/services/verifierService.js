const Groq = require('groq-sdk');

async function verifyClaim(claim, searchResults) {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
  });

  const searchContext = searchResults.map((res, index) => {
    return `[Source ${index + 1}] Title: ${res.title}\nContent: ${res.content}`;
  }).join("\n\n");

  const prompt = `
You are a professional fact checker.
Compare the claim against the provided live web search results.
Classify the claim into one of:
- VERIFIED
- INACCURATE
- FALSE

Rules:
- VERIFIED = mostly correct
- INACCURATE = partially wrong/outdated
- FALSE = clearly incorrect

Claim: "${claim}"

Live Search Context:
${searchContext}

Return JSON strictly in this format:
{
  "status": "FALSE",
  "explanation": "Brief explanation of why it is false based on sources",
  "correct_info": "The actual correct info found"
}
  `;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.3,
      max_tokens: 1500
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error("Error verifying claim:", error);
    return {
      status: "INACCURATE",
      explanation: "Error during AI verification",
      correct_info: "N/A"
    };
  }
}

module.exports = {
  verifyClaim
};
