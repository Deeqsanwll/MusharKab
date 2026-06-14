const { user } = require("../models/user-model");
const bcrypt = require("bcryptjs");
const { Name, Email, Password, Phone } = require("../utils/validation");
const Generatetoken = require("../utils/gentoken");
const sendmail = require("../services/sendmail");
const Signup = async (req, res) => {
  try {
    let { name, _id, email, password, publickey = "sjjs", phone } = req.body;
    let otp = Math.floor(100000 + Math.random() * 900000);
    let salt = await bcrypt.genSalt(10);
    let hashpass = await bcrypt.hash(password, salt);
    const newuser = new user({ ...req.body, password: hashpass, otp });
    res.status(201).send({message:'Successfully registered new user'})
  } catch (error) {
    res.send(error.message)
  }
};
const Signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    let emailval = Email(email);
    if (emailval) return res.status(401).send(emailval.message);
    let passwordval = Password(password);
    if (passwordval) return res.status(401).send(passwordval.message);
    const userexist = await user.findOne({ email });
    const isMatch =
      userexist && (await bcrypt.compare(password, userexist.password));
    if (!(userexist && isMatch)) return res.send("Email or Password iscorrect");
    await Generatetoken(userexist, res);
    res.status(200).send("Successfully Logged In");
  } catch (err) {
    res.send(err.message);
  }
};
const Logout = async (req, res) => {
  res.clearCookie("auth_token");
  res.send("Successfully Logout Musharkab");
};
const Verifyotp = async (req, res) => {
  let { otp, isverify, _id } = req.body;
  const otpexist = await user.findOne({ _id, otp });
  if (!otpexist) return res.status(201).send("invalid OTP please try again.");
  await user.findByIdAndUpdate(
    otpexist?._id,
    { isverify, otp: null },
    { new: true },
  );
  res.status(200).send("Sucessfully Logged In");
};
module.exports = { Signup, Signin, Logout, Verifyotp };
