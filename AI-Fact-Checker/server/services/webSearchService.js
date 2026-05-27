const { tavily } = require("@tavily/core");

async function searchWebForClaim(claim) {
  try {
    const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
    const query = `${claim} latest official data`;
    const response = await tvly.search(query, {
      searchDepth: "basic",
      includeImages: false,
      includeAnswers: false,
      maxResults: 3,
    });
    return response.results || [];
  } catch (error) {
    console.error("Error searching web for claim:", error);
    return [];
  }
}

module.exports = {
  searchWebForClaim
};
