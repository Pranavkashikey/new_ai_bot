const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  sender: { type: String, enum: ['user', 'bot','system'], required: true },
  text: String,
  timestamp: { type: Date, default: Date.now }
});

const sessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  messages: [messageSchema],
  status: { type: String, enum: ['open', 'escalated', 'closed'], default: 'open' }
});

module.exports = mongoose.model('Session', sessionSchema);
