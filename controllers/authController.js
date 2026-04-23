const User = require("../models/User");
const bcrypt = require("bcrypt");

// signup
exports.signup = async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    email,
    password: hashedPassword
  });

  res.redirect("/login");
};

// login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.send("User not found");

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) return res.send("Wrong password");

  // store cookie
  res.cookie("userId", user._id, {
    httpOnly: true
  });

  req.flash("success", "Blog Created Successfully");
  res.redirect("/admin");
};

// logout
exports.logout = (req, res) => {
  res.clearCookie("userId");
  res.redirect("/");
};

exports.profile = async (req, res) => {
  const user = await User.findById(req.cookies.userId);
  res.render("admin/profile", { user });
};

exports.changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  const user = await User.findById(req.cookies.userId);

  const match = await bcrypt.compare(oldPassword, user.password);

  if (!match) {
    req.flash("error", "Old password wrong");
    return res.redirect("/admin/change-password");
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  req.flash("success", "Password updated");
  req.flash("error", "Something went wrong");
  res.redirect("/admin");
};