const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const { extractTextFromPdf } = require('../services/pdfService');
const { extractClaims } = require('../services/claimExtractor');
const { searchWebForClaim } = require('../services/webSearchService');
const { verifyClaim } = require('../services/verifierService');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads/'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

router.post('/verify-pdf', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No PDF file uploaded' });
    }

    const filePath = req.file.path;

    // 1. Extract text from PDF
    const text = await extractTextFromPdf(filePath);
    
    // Clean up uploaded file
    fs.unlinkSync(filePath);

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'Could not extract text from the PDF.' });
    }

    // 2. Extract claims using AI
    const claims = await extractClaims(text);

    if (!claims || claims.length === 0) {
      return res.json({ success: true, results: [] });
    }

    const verificationResults = [];

    // 3 & 4. Search live web data & Verify claims
    for (const claimObj of claims) {
      const claimText = claimObj.claim;
      
      const searchResults = await searchWebForClaim(claimText);
      
      const verificationResult = await verifyClaim(claimText, searchResults);
      
      verificationResults.push({
        claim: claimText,
        status: verificationResult.status,
        explanation: verificationResult.explanation,
        correct_info: verificationResult.correct_info,
        sources: searchResults.map(res => ({
          title: res.title,
          url: res.url
        }))
      });
    }

    return res.json({
      success: true,
      results: verificationResults
    });

  } catch (error) {
    console.error('Error during verification:', error);
    return res.status(500).json({ success: false, error: error.message || 'Internal server error' });
  }
});

module.exports = router;
