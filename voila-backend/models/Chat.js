const mongoose = require('mongoose');

// Schema dei Messaggi (subdocument)
const messageSchema = new mongoose.Schema({
  sender: {
    type: String,
    required: true
  },
  receiver: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Schema della Chat
const chatSchema = new mongoose.Schema({
  // Identificatore della conversazione (es. "userId-chefId")
  conversationId: {
    type: String,
    required: true,
    unique: true
  },
  // Campo opzionale per salvare l'id dell'utente
  userId: {
    type: String,
    required: true
  },
  // Campo opzionale per salvare l'id dello chef
  chefId: {
    type: String,
    required: true
  },
  // Array di messaggi (subdocumenti)
  messages: {
    type: [messageSchema],
    default: []
  },
  // Timestamp creazione chat
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Chat', chatSchema);
