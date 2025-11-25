const Session = require('../models/session');
const { generateReply } = require('../services/llmService');
const faqs = require('../data/faqs.json');

exports.handleMessage = async (req, res) => {
  try {
    const { sessionId, message } = req.body;
    let session = await Session.findOne({ sessionId });

    if (!session) {
      session = new Session({ sessionId, messages: [] });
    }

    
    session.messages.push({ sender: 'user', text: message });

    
    const matchedFaq = faqs.find(faq =>
      message.toLowerCase().includes(faq.question.toLowerCase())
    );

    let botReply;
    if (matchedFaq) {
      botReply = matchedFaq.answer;
    } else {
      botReply = await generateReply({ history: session.messages, faqs, userMessage: message });
    }

    session.messages.push({ sender: 'bot', text: botReply });
    await session.save();

    res.json({ reply: botReply, sessionId: session.sessionId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.getSession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = await Session.findOne({ sessionId });
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }
    res.json(session);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.escalate = async (req, res) => {
  try {
    const { sessionId, reason } = req.body;
    if (!sessionId || !reason) {
      return res.status(400).json({ error: 'sessionId and reason are required' });
    }

   
    const session = await Session.findOne({ sessionId });
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    session.status = 'escalated';
    session.messages.push({ sender: 'system', text: `Escalation reason: ${reason}`, timestamp: new Date() });
    await session.save();

    res.json({ message: 'Session escalated successfully', session });
  } catch (error) {
    console.error('Error in escalate:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
