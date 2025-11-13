var mongoose = require("mongoose");

var userSchema = new mongoose.Schema({
  username: String,
  password: String,
  cartItems: Array,
});

var UserModel = mongoose.model("user", userSchema);
module.exports = UserModel;
// cjsm
