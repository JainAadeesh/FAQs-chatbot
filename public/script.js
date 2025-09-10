// const messagesEl = document.getElementById('messages');
// const form = document.getElementById('chat-form');
// const input = document.getElementById('input');


// function addMessage(role, text, source) {
//   const wrap = document.createElement('div');
//   wrap.className = `message ${role}`;
//   const bubble = document.createElement('div');
//   bubble.className = 'bubble';
//   bubble.textContent = text;
//   wrap.appendChild(bubble);
//   if (source) {
//     const meta = document.createElement('div');
//     meta.className = 'source';
//     meta.textContent = source === 'faq' ? 'From FAQs' : source === 'ai' ? 'AI answer' : '';
//     if (meta.textContent) wrap.appendChild(meta);
//   }
//   messagesEl.appendChild(wrap);
//   messagesEl.scrollTop = messagesEl.scrollHeight;
// }

// addMessage('bot', 'Hi! Ask me about the course: duration, fees, certification, mentors, or learning mode.');

// form.addEventListener('submit', async (e) => {
//   e.preventDefault();
//   const text = input.value.trim();
//   if (!text) return;
//   addMessage('user', text);
//   input.value = '';
//   form.querySelector('button').disabled = true;
//   try {
//     const res = await fetch('/api/chat', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ message: text })
//     });
//     const data = await res.json();
//     if (data.reply) {
//       addMessage('bot', data.reply, data.source);
//     } else {
//       addMessage('bot', 'Sorry, no response.');
//     }
//   } catch (err) {
//     addMessage('bot', 'Network error. Please try again.');
//   } finally {
//     form.querySelector('button').disabled = false;
//   }
// });


const messagesEl = document.getElementById('messages');
const form = document.getElementById('chat-form');
const input = document.getElementById('input');

function addMessage(role, text, source) {
  const wrap = document.createElement('div');
  wrap.className = `message ${role}`;
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;
  wrap.appendChild(bubble);

  if (source) {
    const meta = document.createElement('div');
    meta.className = 'source';
    if (source === 'faq') meta.textContent = 'From FAQs';
    else if (source === 'openai') meta.textContent = 'AI (OpenAI)';
    else if (source === 'gemini') meta.textContent = 'AI (Gemini)';
    if (meta.textContent) wrap.appendChild(meta);
  }

  messagesEl.appendChild(wrap);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

addMessage('bot', '👋 Hi! Ask me about the course: duration, fees, certification, mentors, or learning mode.');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addMessage('user', text);
  input.value = '';
  form.querySelector('button').disabled = true;

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text })
    });
    const data = await res.json();
    if (data.reply) {
      addMessage('bot', data.reply, data.source);
    } else {
      addMessage('bot', 'Sorry, no response.');
    }
  } catch (err) {
    addMessage('bot', '⚠️ Network error. Please try again.');
  } finally {
    form.querySelector('button').disabled = false;
  }
});
