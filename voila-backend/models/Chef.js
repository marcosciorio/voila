// server/models/Chef.js
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    title: String,
    image: String,
    video: String,
    description: String
});

const chefSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    bio: { type: String, required: true },
    image_profilo: { type: String, required: true },
    rating: { type: Number, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    category: { type: String, required: true },
    main_image: { type: String, required: true},
    address: { type: String, required: true },
    zone: { type: String, required: true },
    recipes: [recipeSchema]  // Array di ricette
});

module.exports = mongoose.model('Chef', chefSchema);
