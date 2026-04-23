const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// pages
router.get("/login", (req, res) => {
  res.render("auth/login");
});

router.get("/signup", (req, res) => {
  res.render("auth/signup");
});

// actions
router.post("/signup", authController.signup);
router.post("/login", authController.login);

router.get("/logout", authController.logout);

module.exports = router;