// server/models/Chef.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    image_profilo: { type: String, required: true },
    address: { type: String, required: true },
    zone: { type: String, required: true }
});

module.exports = mongoose.model('User', userSchema);
