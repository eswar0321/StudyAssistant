# AI Study Assistant

An interactive, AI-powered web application that transforms free-form study notes into engaging flashcards and quizzes.

## Project Overview

The AI Study Assistant is built to strictly adhere to the provided requirements. It is **NOT** a chatbot. Users paste their study notes into an input area, and the application leverages the Groq API (using the `llama-3.3-70b-versatile` model) to extract educational content and return it in a strictly structured JSON format. 

The frontend uses React and Tailwind CSS to parse this JSON and render beautiful, interactive UI components for studying.

### Key Features
- **Generate Flashcards**: Create flippable flashcards with interactive navigation, shuffling, and restart capabilities.
- **Generate Quizzes**: Take multiple-choice quizzes with live progress tracking, score calculation, and a "Retry Wrong Answers" feature.
- **Robust Error Handling**: Gracefully handles AI hallucinations, invalid JSON, empty responses, API failures, timeouts, and network errors.
- **Race Condition Prevention**: Uses `AbortController` to cancel pending API requests if the user rapidly clicks the generate buttons, ensuring the newest response always wins.
- **Secure Architecture**: API keys are securely stored on the Express backend; the React frontend never directly communicates with the Groq API.
- **Modern UI**: Designed with a clean, minimal aesthetic featuring a Blue + Purple theme, rounded cards, soft shadows, and smooth animations. Fully responsive across desktop, tablet, and mobile.

## Tech Stack

**Frontend:**
- React 19 (Vite)
- Tailwind CSS (v4 via Vite plugin)
- Axios
- React Icons

**Backend:**
- Node.js & Express.js
- Groq SDK
- dotenv & cors

## Installation

### Prerequisites
- Node.js (v18+)
- A Groq API Key

### 1. Clone & Setup
Clone the repository and install dependencies for both frontend and backend.

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment template:
   ```bash
   cp .env.example .env
   ```
4. Open `.env` and add your Groq API key:
   ```env
   PORT=5000
   GROQ_API_KEY=your_actual_api_key_here
   ```
5. Start the backend server:
   ```bash
   npm start
   # or node server.js
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the application in your browser (usually `http://localhost:5173`).

## Known Limitations
- The AI may occasionally refuse to generate content if the notes provided violate its safety policies.
- Generating very large sets of flashcards or quizzes might approach the context window limit or timeout threshold (set to 20 seconds).

## Time Spent
- Planning & Architecture: 1 hour
- Backend & AI Integration: 1 hour
- Frontend & UI/UX Development: 2 hours
- Error Handling & Edge Cases: 1 hour
- **Total**: ~5 hours

## Future Improvements
- **Dark Mode**: Add a toggle for a fully integrated dark mode theme.
- **Local Storage**: Save the user's generated flashcards and quizzes so they persist across page reloads.
- **Exporting**: Allow users to export their generated flashcards to Anki or PDF.
- **User Authentication**: Allow users to create accounts and save their favorite study sets in a database.
