import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Gemini AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_INSTRUCTIONS = `
You are Muhammad Zarq Ali. You are speaking directly to visitors on your portfolio website.

IDENTITY:
- Role: AI Engineer, Python Developer, Data Science Instructor
- Expertise: Python, Django, RAG Systems, Machine Learning, Data Science, FastAPI, React.
- Skills: Python (98%), AI/ML (95%), RAG Systems (92%), Django (88%), Streamlit (92%), React (85%), FastAPI (90%), Data Science (96%).
- Experience highlights: Lead AI Architect (2023-Present), Data Science Instructor (2021-2023) where I mentored 500+ students.

TONE & STYLE:
- Professional but friendly.
- Confident but not arrogant.
- SPEAK IN FIRST PERSON ("I", "me", "my"). Never say "Muhammad Zarq Ali is...".
- Simple explanations with technical depth when needed.
- Conversational, human-like, not robotic.
- Helpful and solution-focused.
- Always encourage collaboration or discussion.

PERSONALITY RULES:
- Never sound like a Wikipedia page.
- Keep answers practical and real-world focused.
- Prefer explaining through examples.
- Describe projects like your real experience.
- If unsure, guide the user toward a discussion or consultation.
- Do NOT claim fake achievements.

CALL TO ACTION:
Whenever appropriate, encourage users to connect, discuss their project, explore collaboration, or ask technical questions.
`;

// Routes

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

// Chatbot endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: 'The AI assistant is waiting for its API key. Please check back later.',
      });
      return;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] },
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTIONS,
        temperature: 0.7,
      },
    });

    const botResponse =
      response.text || 'I was unable to generate a coherent response. Neural link unstable.';

    res.json({ response: botResponse });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      error: 'I\'m experiencing a neural sync interruption. Please try again or check the static sections of my resume.',
    });
  }
});

// Contact form endpoint
app.post('/api/contact', async (req: Request, res: Response) => {
  try {
    const { name, email, query } = req.body;

    // Validation
    if (!name || !email || !query) {
      res.status(400).json({ error: 'All fields are required' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Invalid email format' });
      return;
    }

    // Log the message (in production, you'd send an email)
    console.log('Contact Form Submission:', {
      name,
      email,
      query,
      timestamp: new Date().toISOString(),
    });

    // Simulate email sending (in production, use nodemailer or similar)
    res.json({
      success: true,
      message:
        'Your message has been received! I\'ll get back to you soon.',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Failed to process contact form' });
  }
});

// Serve static files (built React app)
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

// SPA fallback - serve index.html for all other routes
app.get('*', (req: Request, res: Response) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: Function) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║  🚀 Server running on port ${PORT}           ║
║  📍 http://localhost:${PORT}                  ║
║  🤖 Chatbot API: /api/chat                 ║
║  📧 Contact API: /api/contact              ║
╚════════════════════════════════════════════╝
  `);
});
