var mongoose = require("mongoose");

var bookSchema = new mongoose.Schema({
  title: String,
  isbn: String,
  pageCount: Number,
  publishedDate: {
    $date: String,
  },
  thumbnailUrl: String,
  shortDescription: String,
  longDescription: String,
  status: String,
  authors: Array,
  categories: Array,
  price: Number,
  currency: String,
  discount: Number,
  discountUnits: String,
});

var BookModel = mongoose.model("book", bookSchema);
module.exports = BookModel;
