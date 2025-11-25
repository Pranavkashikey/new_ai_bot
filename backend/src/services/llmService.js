const OpenAI = require("openai");
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function generateReply({ history, faqs, userMessage }) {
  const prompt = `
You are a helpful customer support bot.

FAQs:
${faqs.map(f => `${f.question}: ${f.answer}`).join("\n")}

Conversation history:
${history.map(m => `${m.sender}: ${m.text}`).join("\n")}

User: ${userMessage}
Bot:
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a customer support bot." },
      { role: "user", content: prompt }
    ],
    max_tokens: 150
  });

  return response.choices[0].message.content.trim();
}

module.exports = { generateReply };
