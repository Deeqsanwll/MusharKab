const { Name, Email, Password, Phone } = require("../utils/validation");
const { user } = require("../models/user-model");
const Protectvalidation = async (req, res, next) => {
  let { name, email, password, phone } = req.body;
  let NameVal = Name(name);
  if (NameVal) return res.send(NameVal.message);
  let EmailVal = Email(email);
  let Userexist = await user.findOne({ $or: [{ email }, { phone }] });
  if (Userexist) return res.send("User Already Exists");
  if (EmailVal) return res.send(EmailVal.message);
  let PasswordVal = Password(password);
  if (PasswordVal) return res.send(PasswordVal.message);
  let PhoneVal = Phone(req.body);
  if (PhoneVal) return res.send(PhoneVal.message);
  if(!req.body.data.phoneval) return res.send("Country Code invalid")
  next();
};
module.exports = Protectvalidation;
