const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");



const app = express();

app.use(session({
  secret: "secret",
  resave: false,
  saveUninitialized: true
}));

app.use(flash());

app.use((req, res, next) => {
  console.log(req.flash("success"));

  
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");

  console.log(req.flash("success"));
  next();
});

// DB
mongoose.connect("mongodb://127.0.0.1:27017/problog").then(() => console.log("DB Connected")).catch(err => console.log(err));   

// middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(cookieParser());

// ✅ IMPORTANT LINE (yahi add karna hai)
app.use((req, res, next) => {
  res.locals.userId = req.cookies.userId;
  next();
});

// routes
const blogRoutes = require("./routes/blogRoutes");
const adminRoutes = require("./routes/adminRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/", blogRoutes);
app.use("/admin", adminRoutes);
app.use("/", authRoutes);

// server
app.listen(3000,()=>{
  console.log("http://localhost:3000");
});