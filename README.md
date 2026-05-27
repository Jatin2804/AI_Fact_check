# AI-Fact-Checker

A LIVE AI-powered fact-checking application that uploads PDFs, extracts factual/statistical claims, verifies them using LIVE web data, and classifies claims as: **VERIFIED**, **INACCURATE**, or **FALSE**.

## 🎯 Overview

This application uses **Groq AI** for intelligent claim extraction and verification, combined with **Tavily Search** for real-time web data, to automatically:
1. **Extracts text** from uploaded PDF documents
2. **Identifies factual claims** using Groq AI (Llama 3.3-70B model) - statistical, financial, economic, scientific data
3. **Searches live web data** using Tavily Search to find current information about each claim
4. **Verifies claims** by comparing them against real-time sources using Groq AI
5. **Presents results** with color-coded classifications and explanations

## 🏗️ Architecture

This monorepo contains two main components:

### **Server (`server/`)** 
Express.js backend powered by **Groq AI** and **Tavily Search** that handles:
- PDF file uploads and text extraction
- AI-powered claim extraction using Groq AI (Llama 3.3-70B model)
- Live web search using Tavily Search API
- Claim verification and classification using Groq AI

### **Web (`web/`)**
React frontend featuring:
- Modern drag-and-drop file upload interface
- Real-time verification progress tracking
- Color-coded results visualization
- Responsive design with Tailwind CSS and Framer Motion

## 📁 Folder Structure

```
AI-Fact-Checker/
├── server/                          # Backend API
│   ├── index.js                     # Express server entry point
│   ├── routes/
│   │   └── verifyRoutes.js          # API endpoint for PDF verification
│   ├── services/
│   │   ├── pdfService.js            # PDF text extraction (pdf-parse)
│   │   ├── claimExtractor.js        # AI claim extraction (Groq/Llama)
│   │   ├── webSearchService.js      # Live web search (Tavily)
│   │   └── verifierService.js       # Claim verification logic (Groq/Llama)
│   ├── uploads/                     # Temporary PDF storage
│   ├── package.json                 # Server dependencies
│   ├── .env                         # Environment variables
│   └── .env.example                 # Environment template
│
└── web/                             # Frontend Application
    ├── src/
    │   ├── App.jsx                  # Main application component
    │   ├── screens/
    │   │   └── HomeScreen.jsx       # Main screen with upload & results
    │   ├── components/
    │   │   ├── UploadSection.jsx    # Drag-and-drop file upload
    │   │   ├── ResultCard.jsx       # Individual claim result display
    │   │   ├── LoadingSpinner.jsx   # Loading state component
    │   │   └── ErrorMessage.jsx     # Error display component
    │   ├── services/
    │   │   ├── api.js               # Axios instance configuration
    │   │   ├── factCheckService.js  # API calls to backend
    │   │   └── index.js             # Service exports
    │   ├── constants/
    │   │   └── config.js            # App configuration
    │   ├── utils/
    │   │   └── helpers.js           # Utility functions
    │   └── assets/                  # Images and icons
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    ├── package.json                 # Frontend dependencies
    ├── vite.config.js               # Vite configuration
    └── .env                         # Frontend environment variables
```

## 🔌 API Endpoints

### `POST /api/verify-pdf`

Uploads a PDF document and returns fact-checked claims.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `document` (PDF file)

**Response:**
```json
{
  "success": true,
  "results": [
    {
      "claim": "India GDP growth in 2025 was 15%",
      "status": "FALSE",
      "explanation": "According to official sources, India's GDP growth in 2025 was 6.8%, not 15%",
      "correct_info": "India's GDP growth rate for 2025 was 6.8% according to World Bank data",
      "sources": [
        {
          "title": "World Bank India Economic Report 2025",
          "url": "https://example.com/report"
        }
      ]
    }
  ]
}
```

**Status Classifications:**
- `VERIFIED` - Claim matches current data
- `INACCURATE` - Claim is partially wrong or outdated
- `FALSE` - Claim is completely incorrect

## 🛠️ Technologies & Libraries

### Backend
| Library | Version | Purpose |
|---------|---------|---------|
| `express` | ^5.2.1 | Web server framework |
| `groq-sdk` | ^1.2.0 | AI model integration (Llama 3.3-70B) |
| `@tavily/core` | ^0.7.3 | Live web search API |
| `pdf-parse` | ^1.1.1 | PDF text extraction |
| `multer` | ^2.1.1 | File upload handling |
| `cors` | ^2.8.6 | Cross-origin resource sharing |
| `dotenv` | ^17.4.2 | Environment variable management |
| `axios` | ^1.16.1 | HTTP client |

### Frontend
| Library | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.2.6 | UI framework |
| `vite` | ^8.0.12 | Build tool and dev server |
| `tailwindcss` | ^4.3.0 | Utility-first CSS framework |
| `framer-motion` | ^12.40.0 | Animation library |
| `axios` | ^1.16.1 | HTTP client for API calls |
| `lucide-react` | ^1.16.0 | Icon library |
| `react-query` | ^3.39.3 | Data fetching and caching |

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Valid **Groq API Key** (for AI claim extraction and verification)
- Valid **Tavily API Key** (for live web search)

### 1. Server Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env and add your API keys
# PORT=5000
# GROQ_API_KEY=your_groq_api_key_here
# TAVILY_API_KEY=your_tavily_api_key_here

# Start the server
npm start
```

The server will run on `http://localhost:5000`

### 2. Web App Setup

```bash
# Open a new terminal and navigate to web directory
cd web

# Install dependencies
npm install

# Create .env file (optional - defaults to localhost:5000)
cp .env.example .env

# Start the development server
npm run dev
```


## 🧪 How to Test

### Manual Testing

1. **Start both server and web applications** (follow setup instructions above)

2. **Prepare test PDFs** - Use documents containing factual claims:
   - Economic reports with GDP statistics
   - Scientific papers with data points
   - News articles with numerical claims
   - Financial reports with market data

3. **Upload and verify:**
   - Open `http://localhost:5173` in your browser
   - Drag and drop a PDF file or click to browse
   - Wait for the verification process (may take 30-60 seconds)
   - Review the color-coded results:
     - 🟩 **Green (VERIFIED)**: Claim is accurate
     - 🟨 **Yellow (INACCURATE)**: Claim is partially wrong or outdated
     - 🟥 **Red (FALSE)**: Claim is completely incorrect

4. **Check details:**
   - Click on each result card to see the explanation
   - Review the sources used for verification
   - Compare the original claim with the correct information

### Example Test PDFs

**Test with documents containing:**

1. **Verified Claims** (should pass):
   - "The Earth orbits the Sun"
   - "Water boils at 100°C at sea level"
   - Current year population statistics from official sources

2. **Inaccurate Claims** (should be flagged as partially wrong):
   - Outdated statistics from 5+ years ago
   - Rounded or approximate figures
   - Claims missing important context

3. **False Claims** (should be flagged as incorrect):
   - "India's GDP growth in 2025 was 25%"
   - "The population of the USA is 1 billion"
   - Completely fabricated statistics


## 🎨 Implementation Details

### Claim Extraction Process
1. PDF text is extracted using `pdf-parse`
2. Text is sent to Groq's Llama 3.3-70B model
3. AI identifies factual, numerical, and statistical claims
4. Claims are returned in structured JSON format

### Verification Pipeline
1. Each extracted claim is used to query Tavily's web search
2. Top 3 most relevant and recent sources are retrieved
3. Claim + search results are sent to Groq for verification
4. AI compares claim against live data and classifies it
5. Explanation and correct information are generated

### Frontend Features
- **Drag-and-drop upload** with visual feedback
- **Real-time progress** indicators
- **Animated results** using Framer Motion
- **Responsive design** works on mobile and desktop
- **Color-coded status** for quick visual scanning
- **Expandable cards** to view detailed explanations


## 📄 Example PDFs for Testing


**Built with ❤️ using React, Express, Groq AI, and Tavily Search**
