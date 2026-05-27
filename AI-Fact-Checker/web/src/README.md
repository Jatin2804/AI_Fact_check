# Web Application Structure

## Directory Structure

```
src/
├── assets/          # Static assets (images, icons, etc.)
├── components/      # Reusable UI components
├── constants/       # Application constants and configuration
├── screens/         # Screen/Page components
├── services/        # API services and external integrations
├── utils/           # Utility functions and helpers
├── App.jsx          # Main application component
├── main.jsx         # Application entry point
└── index.css        # Global styles
```

## Key Files

### Services (`src/services/`)
- **api.js**: Base API client configuration with axios interceptors
- **factCheckService.js**: Fact-checking API endpoints
- **index.js**: Barrel export for all services

### Screens (`src/screens/`)
- **HomeScreen.jsx**: Main home screen with upload and results

### Components (`src/components/`)
- **UploadSection.jsx**: File upload component with drag & drop
- **ResultCard.jsx**: Display verification results

### Constants (`src/constants/`)
- **config.js**: Application configuration and constants

### Utils (`src/utils/`)
- **helpers.js**: Common utility functions

## Usage

### Running the Application
```bash
npm start        # Start development server
npm run dev      # Alternative command
npm run build    # Build for production
npm run preview  # Preview production build
```

### Environment Variables
Create a `.env` file in the web directory:
```
VITE_API_BASE_URL=http://localhost:5000
```

### API Service Usage
```javascript
import { verifyPDF, verifyClaim } from './services';

// Verify a PDF document
const result = await verifyPDF(file);

// Verify a single claim
const claimResult = await verifyClaim("Some claim text");
```

## Code Style
- Use functional components with hooks
- Follow React best practices
- Use Tailwind CSS for styling
- Keep components small and focused
- Separate business logic into services
