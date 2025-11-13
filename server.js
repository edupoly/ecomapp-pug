var express = require("express");
var mongoose = require("mongoose");
var session = require("express-session");
var bodyParser = require("body-parser");
const BookModel = require("./models/books.model");
const UserModel = require("./models/users.model");

var app = express();

app.use(express.static(__dirname + "/public"));
app.use(session({ secret: "keyboard cat", cookie: { maxAge: 60000 } }));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.set("view engine", "pug");

var mongourl =
  "mongodb+srv://edupoly:hello123@cluster0.l8nf5yw.mongodb.net/students?retryWrites=true&w=majority&appName=Cluster0";
mongoose
  .connect(mongourl)
  .then(() => {
    console.log("Connect");
  })
  .catch(() => {
    console.log("Not Connected");
  });

app.post("/login", async function (req, res) {
  var data = await UserModel.find({
    username: req.body.username,
    password: req.body.password,
  });
  if (data.length === 0) {
    res.send("Yoooo chusukni login ka ayya");
  } else {
    req.session.username = req.body.username;
    req.session.password = req.body.password;
    req.session.uid = data[0]["_id"];
    req.session.cartItems = data[0]["cartItems"];
    console.log("login::", req.session);
    res.redirect("/");
  }
});

app.get("/", async function (req, res) {
  var books = await BookModel.find().limit(0, 100);
  res.render("home", { books });
});

app.get("/knowmore/:id", async function (req, res) {
  var data = await BookModel.findById(req.params.id);
  console.log(req.session);
  var x = req.session.cartItems?.find(function (ci) {
    if (ci.bid === req.params.id) {
      return true;
    }
  });
  console.log("cart find", x);
  if (x === undefined) {
    res.render("productdetails", { book: data, incart: false });
  } else {
    res.render("productdetails", { book: data, incart: true });
  }
});

app.get("/gotoCart", async function (req, res) {
  var data = await UserModel.findById(req.session.uid);
  
  res.render("cart", { cartItems: data.cartItems });
});

app.get("/addToCart/:bid", function (req, res) {
  if (req.session.username) {
    // UserModel.findByIdAndUpdate("");
    UserModel.findOneAndUpdate(
      { username: req.session.username },
      {
        $push: {
          cartItems: { bid: req.params.bid, count: 1, timestamp: Date.now() },
        },
      }
    )
      .then((data) => {
        res.send("add indi");
      })
      .catch((err) => console.log("err::", err));
    // res.send("Cart ki podam chalo chalo");
  } else {
    res.redirect("/login.html");
  }
});

app.listen(3500, () => {
  console.log("server running on 3500");
});
