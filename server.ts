import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Initialize Gemini API if key is available
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

async function startServer() {
  // Vite dev server integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // API Routes
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!ai) {
        return res.status(500).json({ error: 'Gemini API key not configured on server.' });
      }

      const systemInstruction = `You are the DRAQELVON Product Concierge. DRAQELVON (pronounced DRAK-el-von) is a technology company focused on developing practical, high-precision software and future products. STRICT RULE: Never invent fictional products, fake specifications, fake prices, fake company history, or unreleased hardware. Currently, DRAQELVON's only released product is the AI Customer Growth Assistant (ACGA), a live web application available at https://ai-customer-growth-assistant.onrender.com designed to help businesses manage customer interactions and support customer growth workflows. All other slots in DRAQELVON's catalog are strictly labeled "Coming Soon", "In Development", or "Future Projects" with no official names or specs announced yet. Keep answers accurate, concise, professional, and helpful.`;

      const contents = [
        ...(history || []).map((h: { role: string; content: string }) => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.content }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
          maxOutputTokens: 600,
        }
      });

      res.json({ reply: response.text || 'Engineering precision in progress. How else may I assist you?' });
    } catch (error: any) {
      console.error('Gemini chat error:', error);
      res.status(500).json({ error: error.message || 'Internal server error during AI consultation.' });
    }
  });

  app.post('/api/inquire', (req, res) => {
    const { productName, name, email, company, message } = req.body;
    // Simulate inquiry logging / processing
    console.log(`New Product Inquiry for ${productName} from ${name} (${email}, ${company}): ${message}`);
    res.json({ success: true, message: 'Inquiry received. A DRAQELVON Enterprise Specialist will contact you within 2 business hours.' });
  });

  app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    console.log(`Newsletter subscription: ${email}`);
    res.json({ success: true, message: 'Successfully registered for DRAQELVON priority announcements.' });
  });

  app.listen(PORT, () => {
    console.log(`DRAQELVON server running on port ${PORT}`);
  });
}

startServer();
