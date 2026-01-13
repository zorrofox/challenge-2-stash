# Stash — (Personal Link Aggregator) 🚀

Stash is a high-performance, AI-driven personal link aggregator designed to transform your saved URLs into an organized, searchable knowledge base. It uses **Gemini 3** to automatically read, summarize, and categorize your links with state-of-the-art intelligence.

## ✨ Features

- **AI-Powered Summaries**: Gemini 3 automatically condenses articles into concise 3-sentence summaries.
- **Smart Tagging**: Automatically categorizes links with relevant tags based on content.
- **"Chat with your Stash"**: A semantic search feature that allows you to ask natural language questions about your saved links.
- **Premium Design**: A high-end, responsive UI using Glassmorphism and fluid animations.
- **Secure Auth**: Powered by Google Login via Firebase Authentication.
- **Real-time Sync**: Instant updates across devices with Google Cloud Firestore.

## 🛠️ Tech Stack

- **Frontend**: Next.js 16.1.1 (App Router)
- **UI Architecture**: React 19.2.3 (Secure versions against recent vulnerabilities)
- **Styling**: Vanilla CSS (Premium Aesthetics, Dark Mode)
- **Backend/Auth**: Firebase & Firestore
- **AI Engine**: Gemini 3 API

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18.x or later
- A Firebase project
- A Gemini API Key from [Google AI Studio](https://aistudio.google.com/)

### 2. Installation

Clone the repository and install dependencies:

```bash
npm install
```

### 3. Configuration

1. Create a `.env.local` file in the root directory.
2. Add your credentials following this template:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# AI Platform Selection (studio or vertex)
# Recommended: vertex (Uses Firebase Vertex AI SDK for higher security)
NEXT_PUBLIC_AI_PLATFORM=vertex
```

---

## 🔧 Firebase & Vertex AI Setup Guide

Follow these steps to configure your project from scratch:

### 1. Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **"Add project"** and follow the prompts.

### 2. Register Your Web App
1. In your project overview, click the **Web icon (</>)** to add a new app.
2. Give it a nickname (e.g., "Stash-Web") and click **"Register app"**.
3. Copy the `firebaseConfig` object and map the values to your `.env.local` variables.

### 3. Enable Authentication (Google Login)
1. Go to **Build -> Authentication** and click **"Get started"**.
2. Go to the **Sign-in method** tab.
3. Select **Google**, enable it, choose a support email, and click **Save**.
4. In **Settings -> Authorized domains**, ensure `localhost` is listed.

### 4. Enable Firestore Database
1. Go to **Build -> Firestore Database** and click **"Create database"**.
2. Select a location and start in **"Test mode"** (for development).

### 5. Activate Vertex AI for Firebase (Crucial)
1. Go to **Build -> Vertex AI** and click **"Get started"**.
2. This will enable the necessary APIs and allow secure, client-side access to Gemini without exposing API keys.
3. Ensure no `NEXT_PUBLIC_GEMINI_API_KEY` is needed for the `vertex` platform path.

---

## 🛡️ Security Note
This project specifically uses **React 19.2.3+** and **Next.js 16.0.7+** to ensure protection against the "React Security Winter 2025-2026" vulnerabilities (React2Shell, etc.).

## 🔍 Troubleshooting
If you encounter a "Login failed" error or AI processing fails, verify:

1.  **Firebase API Key**: Ensure it matches the one in your console.
2.  **Authorized Domains**: Check that your dev URL (usually `localhost`) is added in Auth settings.
3.  **API Not Enabled**: If you see `AI/api-not-enabled`, repeat **Step 5** in the Setup Guide above.
4.  **Firestore Security Rules**: If data isn't saving (stuck in "Processing"), ensure your rules allow writes. Example for dev:
    ```javascript
    allow read, write: if request.auth != null;
    ```
5.  **Firestore Index Error**: If you see an "Index building" error in the console, click the link provided in the error message to automatically create the required composite index.
6.  **Browser Console**: Check F12 for specific Firebase error codes like `PERMISSION_DENIED` or `failed-precondition`.



---
*Developed for Internal Vibe Coding Challenge 2: Stash*
