// import express from 'express';
// import dotenv from 'dotenv';
// import path from 'path';
// import { fileURLToPath } from 'url';
// import OpenAI from 'openai';

// dotenv.config();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// const port = process.env.PORT || 3000;

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static(path.join(__dirname, 'public')));

// // FAQ knowledge base
// const faqs = [
//   {
//     question: 'greeting',
//     keywords: ['hello', 'hi', 'hii', 'hey', 'good morning', 'good afternoon', 'good evening'],
//     answer: 'Hello! How can I help you today?'
//   },
//   {
//     question: 'course duration',
//     keywords: ['duration', 'length', 'long', 'weeks', 'months'],
//     answer: 'The course runs for 12 weeks, with 6-8 hours of study per week.'
//   },
//   {
//     question: 'fees',
//     keywords: ['fee', 'cost', 'price', 'tuition', 'payment'],
//     answer: 'The course fee is $499. Flexible monthly installments are available.'
//   },
//   {
//     question: 'certification',
//     keywords: ['certificate', 'certification', 'credential', 'completion'],
//     answer: 'Yes, you receive a verified certificate upon successful completion.'
//   },
//   {
//     question: 'mentor availability',
//     keywords: ['mentor', 'instructor', 'support', 'help', 'doubts', 'office hours'],
//     answer: 'Mentors are available via chat and weekly office hours for 1:1 guidance.'
//   },
//   {
//     question: 'learning mode',
//     keywords: ['online', 'learning mode', 'self paced', 'live', 'recorded'],
//     answer: 'Learning is online with a mix of self-paced modules and weekly live sessions.'
//   }
// ];

// function normalize(text) {
//   return (text || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
// }

// function scoreQuestion(userText, entry) {
//   const text = normalize(userText);
//   let score = 0;
//   for (const kw of entry.keywords) {
//     const kwLower = (kw || '').toLowerCase();
//     if (text.includes(kwLower)) score += 2;
//   }
//   if (text.includes((entry.question || '').toLowerCase())) score += 3;
//   const words = new Set(text.split(/\s+/).filter(Boolean));
//   for (const kw of entry.keywords) {
//     const kwLower = (kw || '').toLowerCase();
//     if (words.has(kwLower)) score += 1;
//   }
//   return score;
// }

// function findBestFaq(userText) {
//   let best = null;
//   let bestScore = 0;
//   for (const entry of faqs) {
//     const s = scoreQuestion(userText, entry);
//     if (s > bestScore) {
//       bestScore = s;
//       best = entry;
//     }
//   }
//   if (bestScore >= 2) return best;
//   return null;
// }

// const openaiKey = process.env.OPENAI_API_KEY;
// const openai = openaiKey ? new OpenAI({ apiKey: openaiKey }) : null;
// const aiEnabled = !!openai;

// app.post('/api/chat', async (req, res) => {
//   const { message } = req.body || {};
//   if (!message || typeof message !== 'string') {
//     return res.status(400).json({ error: 'Missing message' });
//   }

//   const matched = findBestFaq(message);
//   if (matched) {
//     return res.json({ source: 'faq', reply: matched.answer });
//   }

//   if (openai) {
//     try {
//       const systemPrompt = `You are a helpful course assistant. If the user asks about course duration, fees, certification, mentor availability, or learning mode, answer clearly and concisely. If content is outside course FAQs, provide a brief, helpful response in one or two sentences.`;
//       const response = await openai.chat.completions.create({
//         model: 'gpt-4o-mini',
//         messages: [
//           { role: 'system', content: systemPrompt },
//           { role: 'user', content: message }
//         ],
//         temperature: 0.3,
//         max_tokens: 200
//       });
//       const text = response.choices?.[0]?.message?.content?.trim() || 'Sorry, I could not generate a response.';
//       return res.json({ source: 'ai', reply: text });
//     } catch (err) {
//       console.error('OpenAI Error:', err);
//       const details = (err && err.response && err.response.data) ? err.response.data : (err && err.message) ? err.message : String(err);
//       return res.status(502).json({ error: 'AI error', details });
//     }
//   }

//   return res.json({
//     source: 'default',
//     reply: "I'm not sure about that. Try asking about duration, fees, certification, mentors, or learning mode."
//   });
// });

// // Simple status endpoint to verify AI availability from the client
// app.get('/api/status', (_req, res) => {
//   res.json({
//     ok: true,
//     aiEnabled,
//     hasApiKey: !!openaiKey,
//     port
//   });
// });
// app.get('/health', (_req, res) => {
//   res.json({ ok: true });
// });

// app.listen(port, () => {
//   console.log(`✅ Server running on http://localhost:${port}`);
// });

import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// FAQ knowledge base
const faqs = [
  {
    question: 'greeting',
    keywords: ['hello', 'hi', 'hii', 'hey', 'good morning', 'good afternoon', 'good evening'],
    answer: 'Hello! How can I help you today?'
  },
  {
    question: 'course duration',
    keywords: ['duration', 'length', 'long', 'weeks', 'months'],
    answer: 'The course runs for 12 weeks, with 6-8 hours of study per week.'
  },
  {
    question: 'fees',
    keywords: ['fee', 'cost', 'price', 'tuition', 'payment'],
    answer: 'The course fee is $499. Flexible monthly installments are available.'
  },
  {
    question: 'certification',
    keywords: ['certificate', 'certification', 'credential', 'completion'],
    answer: 'Yes, you receive a verified certificate upon successful completion.'
  },
  {
    question: 'mentor availability',
    keywords: ['mentor', 'instructor', 'support', 'help', 'doubts', 'office hours'],
    answer: 'Mentors are available via chat and weekly office hours for 1:1 guidance.'
  },
  {
    question: 'learning mode',
    keywords: ['online', 'learning mode', 'self paced', 'live', 'recorded'],
    answer: 'Learning is online with a mix of self-paced modules and weekly live sessions.'
  }
];

function normalize(text) {
  return (text || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
}

function scoreQuestion(userText, entry) {
  const text = normalize(userText);
  let score = 0;
  for (const kw of entry.keywords) {
    if (text.includes(kw.toLowerCase())) score += 2;
  }
  if (text.includes(entry.question.toLowerCase())) score += 3;
  const words = new Set(text.split(/\s+/).filter(Boolean));
  for (const kw of entry.keywords) {
    if (words.has(kw.toLowerCase())) score += 1;
  }
  return score;
}

function findBestFaq(userText) {
  let best = null;
  let bestScore = 0;
  for (const entry of faqs) {
    const s = scoreQuestion(userText, entry);
    if (s > bestScore) {
      bestScore = s;
      best = entry;
    }
  }
  return bestScore >= 2 ? best : null;
}

// AI clients
const openaiKey = process.env.OPENAI_API_KEY;
const openai = openaiKey ? new OpenAI({ apiKey: openaiKey }) : null;

const geminiKey = process.env.GEMINI_API_KEY;
const gemini = geminiKey ? new GoogleGenAI({ apiKey: geminiKey }) : null;

app.post('/api/chat', async (req, res) => {
  const { message } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Missing message' });
  }

  // Check FAQ first
  const matched = findBestFaq(message);
  if (matched) {
    return res.json({ source: 'faq', reply: matched.answer });
  }

  // Try OpenAI first
  if (openai) {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a helpful course assistant.' },
          { role: 'user', content: message }
        ],
        temperature: 0.3,
        max_tokens: 200
      });
      const text = response.choices?.[0]?.message?.content?.trim();
      if (text) return res.json({ source: 'openai', reply: text });
    } catch (err) {
      console.error('OpenAI error:', err.message || err);
    }
  }

  // Fallback: Gemini
  if (gemini) {
    try {
      const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ parts: [{ text: message }] }]
      });
      const text = response.response?.candidates?.[0]?.content?.parts?.[0]?.text || response.text;
      if (text) return res.json({ source: 'gemini', reply: text.trim() });
    } catch (err) {
      console.error('Gemini error:', err.message || err);
    }
  }

  // Final fallback
  return res.json({
    source: 'default',
    reply: "I'm not sure about that. Try asking about duration, fees, certification, mentors, or learning mode."
  });
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
