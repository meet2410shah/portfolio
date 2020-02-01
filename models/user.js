const mongoose = require(`mongoose`);
const Schema = mongoose.Schema;

// Create Schema and Model
const userSchema = new Schema({
  name: String,
  email: String,
  contact: Number,
  type: String,
  payment: { type: Boolean, default: false },
  order_id: { type: String, default: "" }
});

module.exports = mongoose.model(`User`, userSchema);
