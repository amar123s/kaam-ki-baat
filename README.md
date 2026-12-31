# 🚀 Kaam Ki Baat – AI-Powered Multilingual Job Assistant

### Apni Bhasha Mein Job Samjho.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=for-the-badge)](https://kaam-ki-baat-seven.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/amar123s/kaam-ki-baat)

**Kaam Ki Baat** is a multilingual, AI-powered job-message assistant designed to help workers understand job opportunities, interview details, and work instructions shared through text or voice messages.

In India, many job opportunities are communicated through informal WhatsApp messages, voice recordings, and regional languages. Important details like salary, interview timings, location, and required documents can easily get lost in translation.

Kaam Ki Baat solves this problem by converting unstructured job-related messages into clear, structured, and easy-to-understand information in the user's preferred language.

🌐 **Live Application:** https://kaam-ki-baat-seven.vercel.app/

---

## ✨ Key Features

### 🎙️ Live Voice Recording
- Record job-related messages directly through the browser microphone.
- Uses the browser's MediaRecorder API.
- Upload recorded audio to the backend for processing.

### 📝 AI-Powered Speech-to-Text
- Converts spoken job messages into text using **Sarvam AI Saaras v3**.
- Processes voice recordings to extract meaningful information.

### 🌐 Multilingual Understanding
- Supports job messages in multiple Indian languages.
- Understands unstructured job-related communication.
- Makes job information accessible to users who prefer regional languages.

### 🔄 Preferred Language Output
- Select your preferred output language.
- Get extracted job information in the selected language.
- Makes important job instructions easier to understand.

### 🧠 AI Job Analysis
Uses **Sarvam AI 105B** to analyze unstructured job messages and identify important information.

### 📋 Structured Job Information

Extracts and organizes:

- **Job Title**
- **Company Name**
- **Date**
- **Time**
- **Location**
- **Salary**
- **Required Documents**
- **Important Instructions**
- **Job Summary**

### ✍️ Manual Text Input
- Paste or type a job-related message.
- Analyze text without recording audio.
- Get structured job information instantly.

### 🔐 Secure API Configuration
- Uses environment variables for API credentials.
- Keeps sensitive API keys outside the public repository.
- Supports separate frontend and backend configuration.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Browser MediaRecorder API

### Backend
- Node.js
- Express.js
- Multer
- CORS
- dotenv

### AI & Language Processing
- **Sarvam AI Saaras v3** – Speech-to-text conversion.
- **Sarvam AI 105B** – Multilingual understanding, job information extraction, and preferred-language output.
- **Sarvam AI Bulbul v3** – Text-to-speech capability included in the project architecture for future voice-based enhancements.

---

## ⚙️ Project Architecture

The application follows a frontend-backend architecture with AI-powered language processing.

### Voice Processing Flow

1. User selects their preferred output language.
2. User records a job-related voice message.
3. Browser MediaRecorder captures the audio.
4. Audio is uploaded to the Express backend using Multer.
5. Sarvam AI Saaras v3 converts the audio into text.
6. Sarvam AI 105B analyzes the transcript.
7. Important job details are extracted and structured.
8. The result is presented in the user's preferred language.

### Text Processing Flow

1. User enters or pastes a job-related message.
2. The backend receives the text.
3. Sarvam AI analyzes the unstructured message.
4. Relevant job information is extracted.
5. Structured results are returned to the frontend.

---

## 📂 Project Structure

```text
kaam-ki-baat/
│
├── .github/
│
├── backend/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── index.html
│   └── vite.config.js
│
├── .env.example
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run Kaam Ki Baat locally.

### 1. Clone the Repository

```bash
git clone https://github.com/amar123s/kaam-ki-baat.git

cd kaam-ki-baat
```

### 2. Install Backend Dependencies

```bash
cd backend

npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the `backend` directory.

You can use the provided `.env.example` as a reference.

```env
PORT=300
SARVAM_API_KEY=your_api_key_goes_here
CLIENT_URL=
```

- `PORT` – Backend server port.
- `SARVAM_API_KEY` – Your Sarvam AI API key.
- `CLIENT_URL` – Frontend URL allowed to access the backend through CORS.

Never commit your actual `.env` file or API key.

### 4. Start the Backend

```bash
node server.js
```

Alternatively, use the start script configured in `package.json`.

### 5. Configure Frontend Environment Variables

Inside the `frontend` directory, create a `.env` file:

```env
VITE_API_URL=
```

Set this to your backend API base URL.

### 6. Start the Frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Open the local Vite URL displayed in your terminal.

---

## 🔐 Environment Variables

The project uses environment variables to keep configuration and sensitive credentials separate from application code.

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `SARVAM_API_KEY` | Sarvam AI authentication key |
| `CLIENT_URL` | Frontend URL for backend CORS configuration |
| `VITE_API_URL` | Backend API URL used by the frontend |

### .env.example

The repository should include example environment files containing the required variable names without exposing actual credentials.

**backend/.env.example**

```env
PORT=300
SARVAM_API_KEY=your_api_key_goes_here
CLIENT_URL=
```

**frontend/.env.example**

```env
VITE_API_URL=
```

Make sure real `.env` files are included in `.gitignore`.

---

## 🎤 How to Use

1. Open the [Kaam Ki Baat Live Application](https://kaam-ki-baat-seven.vercel.app/).
2. Select your preferred output language.
3. Choose voice input or manual text input.
4. For voice input, click **Start Recording**.
5. Allow microphone access when prompted.
6. Speak a job-related message.
7. Click **Stop Recording**.
8. Wait for the AI to process the message.
9. View the extracted job details in your preferred language.

---

## 🔒 Security Considerations

- API credentials are managed through environment variables.
- Never expose your Sarvam API key in frontend code.
- Never commit `.env` files.
- Keep `node_modules/`, `uploads/`, and build output directories out of version control.
- Maintain `.env.example` files for configuration reference.

Recommended `.gitignore` entries:

```gitignore
node_modules/
.env
.env.*
!.env.example
uploads/
dist/
```

---

## 🎯 Project Objective

The goal of Kaam Ki Baat is to make job-related communication more accessible and understandable.

Many workers receive employment opportunities and instructions through informal messages, voice notes, and regional languages.

Understanding these messages shouldn't require fluency in English.

By combining speech recognition, multilingual AI, and structured information extraction, Kaam Ki Baat helps users identify the information that actually matters before taking the next step.

**Making job opportunities easier to understand, one message at a time.**

---

## 🔮 Future Improvements

- 🔊 Text-to-speech functionality for users who prefer listening.
- 🌍 Expanded support for more Indian languages.
- 📊 Confidence indicators for extracted job information.
- 📚 Persistent job-message history.
- 📱 Mobile-first experience and PWA support.
- 🔑 User authentication and personalized profiles.
- 📍 Improved location and date extraction.
- ⚡ Better handling of relative dates and ambiguous instructions.
- 🚀 Further production deployment and scalability improvements.

---

## 👨‍💻 Developer

**Amar Bholwankar**

Full Stack Developer | AI & GenAI Enthusiast

- GitHub: [@amar123s](https://github.com/amar123s)
- Project Repository: [Kaam Ki Baat](https://github.com/amar123s/kaam-ki-baat)
- Live Demo: [Try Kaam Ki Baat](https://kaam-ki-baat-seven.vercel.app/)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Kaam Ki Baat – Apni Bhasha Mein Job Samjho.**

