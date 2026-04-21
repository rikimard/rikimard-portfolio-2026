# UI/UX Portfolio - AI Studio Build

A high-fidelity, minimalist portfolio application built with React, Vite, and Tailwind CSS. Featuring fluid animations and a dark-themed aesthetic.

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:

- **Node.js**: Version 18.0.0 or higher (LTS recommended)
- **npm**: Usually comes bundled with Node.js

## Getting Started

Follow these steps to get the project running locally:

### 1. Extract the Project
If you downloaded this as a ZIP file from AI Studio, extract it to a folder on your computer.

### 2. Open Terminal
Open your terminal (Command Prompt, PowerShell, or Terminal on macOS/Linux) and navigate to the project directory:

```bash
cd path/to/your/extracted-folder
```

### 3. Install Dependencies
Run the following command to install all necessary packages:

```bash
npm install
```

### 4. Set Up Environment Variables (Optional)
If your app uses the Gemini API or other external services, create a `.env` file in the root directory:

```bash
touch .env
```

Add your API keys if needed:
```env
GEMINI_API_KEY=your_api_key_here
```

### 5. Run the Development Server
Start the local development server:

```bash
npm run dev
```

Once the server starts, you will see a URL in your terminal (usually `http://localhost:3000`). Open this URL in your web browser to view the application.

## Available Scripts

- `npm run dev`: Starts the development server with Hot Module Replacement (HMR).
- `npm run build`: Compiles the application for production into the `dist/` folder.
- `npm run preview`: Locally previews the production build.
- `npm run lint`: Runs TypeScript type checking.

## Technologies Used

- **React 19**: UI library.
- **Vite**: Next-generation frontend tooling.
- **Tailwind CSS 4**: Utility-first CSS framework.
- **Motion (Framer Motion)**: For smooth, high-performance animations.
- **Lucide React**: For beautiful, consistent iconography.

---

Built with [Google AI Studio](https://ai.studio/build)
