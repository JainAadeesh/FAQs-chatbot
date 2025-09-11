## Course FAQ Chatbot

A simple Node.js web app that answers students’ FAQs about a course with an attractive chat UI. It handles at least five FAQs (duration, fees, certification, mentor availability, learning mode) and optionally uses OpenAI for smarter fallback answers if an API key is provided.

🌐 Live Demo

🔗 Live Project: [https://faqs-chatbot.vercel.app/]

📂 GitHub Repository: [https://github.com/JainAadeesh/FAQs-chatbot]

📹 Demo Video: [https://drive.google.com/file/d/1_rIEWdWe8PgHeWbS1dBJ2EK5ko_BRxC1/view?usp=sharing]

### Features
- Instant answers from a built‑in FAQ knowledge base
- Optional AI fallback using OpenAI (set `OPENAI_API_KEY`)
- Clean, modern chat UI (no build tools required)

### Requirements
- Node.js 18+

### Setup
```bash
npm install
```

### Run
```bash
npm start
# Server: http://localhost:3100
```

### Enable AI (optional)
Create a `.env` file in the project root:
```bash
PORT=3100
GEMINI_API_KEY=your_gemini_api_key_here   # required for AI fallback
OPENAI_API_KEY=your_openai_api_key_here   # optional

```
Restart the server. When a question doesn’t match FAQs, the bot will consult the AI.

### Project Structure
```
server.js          # Express server, FAQ logic, optional OpenAI fallback
public/
  index.html       # Chat UI
  styles.css       # Styling
  script.js        # Client chat logic
package.json
README.md
```

### FAQ Examples
- Course duration
- Fees
- Certification
- Mentor availability
- Learning mode (online/self‑paced/live)

### Notes
- If `OPENAI_API_KEY` is not set, the app still answers via FAQs and shows a gentle fallback for unknowns.


