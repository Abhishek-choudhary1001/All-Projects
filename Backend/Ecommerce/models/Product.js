const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    id:  { type: String, required: true },
    title: { type: String },
    price: { type: Number, required: true },
    description: { type: String },
    image: { type: String }, // Add this field if you want to save the image URL
    category: { type: String } // Add this field if you want to save the category
});
module.exports = mongoose.model('Product', productSchema);