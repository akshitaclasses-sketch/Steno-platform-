# Steno Platform - Online Stenography Learning & Practice

## Overview
A comprehensive web platform for learning and practicing stenography through live dictations, audio transcription, and performance tracking.

## Features
- 📚 Multiple courses and batch options
- 💳 QR code-based payment integration
- 📱 WhatsApp payment notifications
- 🎙️ Audio dictation exercises with time limits
- 📊 Performance tracking (words, accuracy metrics)
- 📈 Student progress dashboard
- 👨‍💼 Admin panel for course and content management

## Tech Stack
- **Frontend**: React.js, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Payment**: Razorpay / UPI QR Integration
- **Messaging**: WhatsApp Business API
- **Audio Processing**: Web Audio API

## Project Structure
```
Steno-platform-/
├── frontend/              # React application
├── backend/               # Node.js/Express server
├── docs/                  # Documentation
└── README.md
```

## Installation & Setup

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Configure environment variables
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Features Documentation
See `docs/FEATURES.md` for detailed feature documentation.
See `docs/API_DOCUMENTATION.md` for API endpoints.
