const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  mrp: { type: Number, required: true }, // For discount display
  brand: { type: String, required: true }, // e.g., "Honda", "Hero"
  category: { type: String, required: true }, // e.g., "Brake & Clutch"
  subCategory: { type: String }, // e.g., "Brake Disc Plate"
  vehicleType: { type: String, enum: ['Bike', 'Car'], required: true },
  compatibleVehicles: [{ type: String }],
  images: [{ type: String }], // URLs from Cloudinary
  stock: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  reviews: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number },
    comment: { type: String },
    date: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
