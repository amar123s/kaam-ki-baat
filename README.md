Kaam Ki Baat

Apni bhasha mein job samjho.

Kaam Ki Baat is a multilingual AI-powered job-message assistant designed to help workers understand job opportunities and instructions shared through text or voice.

It can take a job-related message in a local language, convert spoken audio into text, extract important job information, and present the result in the user's preferred language.

✨ Features

🎙️ Live voice input — record a job message directly from the browser microphone.

📝 Speech-to-text — converts spoken job messages into text using Sarvam AI Saaras.

🌐 Multilingual understanding — supports job messages in multiple Indian languages.

🔄 Preferred-language output — presents extracted job information in the language selected by the user.

🧠 AI job analysis — extracts useful information from unstructured job messages.

📋 Structured job details — identifies:

Job title

Company

Date

Time

Location

Salary

Required documents

Instructions

Summary

✍️ Text input — users can also paste a job message manually.

🔐 Environment-variable based API key — the Sarvam API key is kept outside the public repository.

🛠️ Tech Stack

Frontend

React

Vite

JavaScript

Browser MediaRecorder API

CSS

Backend

Node.js

Express.js

Multer

CORS

dotenv

AI

Sarvam AI

Saaras v3 — speech-to-text

Sarvam 105B — multilingual job analysis and preferred-language output

Bulbul v3 — text-to-speech capability is included in the project architecture for future/extended voice features

🚀 Getting Started

1. Clone the Repository

bash
git clone https://github.com/YOUR_USERNAME/kaam-ki-baat.git / cd kaam-ki-baat

2. Install backend dependencies

cd backend
npm install

3. Configure environment variables

Create backend/.env:

PORT=3000
SARVAM_API_KEY=your_sarvam_api_key_here

Never commit the real .env file or API key.

4. Start the backend

node server.js

or use the start command configured in package.json.

5. Install and start the frontend

In another terminal:

cd frontend
npm install
npm run dev

Open the Vite URL shown in the terminal.

🎤 Using Voice Input

Select your preferred output language.

Click Start Recording.

Allow microphone access when the browser asks.

Speak the job-related message.

Click Stop Recording.

The recording is sent to the backend.

Sarvam converts speech into text.

The transcript is analyzed by the AI.

Job details are displayed in the selected language.

🔐 Security

The project uses environment variables for secrets.

Do not commit:

.env
node_modules/
uploads/
dist/

The repository should contain an .env.example file showing which variables are required without exposing real credentials.

🎯 Project Goal

Many job opportunities are communicated through informal WhatsApp messages, phone recordings, and regional languages. Important information such as salary, interview time, location, and required documents can easily be missed.

Kaam Ki Baat aims to make these messages easier to understand by turning unstructured, multilingual job communication into clear and actionable information.

🔮 Possible Future Improvements

Voice output for workers who prefer listening instead of reading.

More Indian language support.

Better validation and confidence indicators for extracted information.

Persistent job history.

Mobile-first/PWA experience.

Authentication and user profiles.

Deployment with production API/frontend hosting.

More robust handling of dates, relative times, and locations.


