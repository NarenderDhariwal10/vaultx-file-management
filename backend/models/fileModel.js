const mongoose = require('mongoose');

const fileSchema = mongoose.Schema({
  filename: String,
  size: Number,
  s3Key: String,
  uploadedBy: String, // userId
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('File',fileSchema);