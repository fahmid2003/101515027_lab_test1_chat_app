const mongoose = require('mongoose');

const privateMessageSchema = new mongoose.Schema({
  from_user: { 
    type: String, 
    required: true 
  },
  to_user: { 
    type: String, 
    required: true 
  },
  message: { 
    type: String, 
    required: true 
  },
  date_sent: { 
    type: String, 
    default: () => new Date().toLocaleString() // Matches the timestamp format in your screenshots
  }
});

module.exports = mongoose.model('PrivateMessage', privateMessageSchema);