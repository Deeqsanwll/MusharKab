const jwt = require("jsonwebtoken");
const ProtectLogin = async (req, res, next) => {
  let token = req.cookies["auth_token"];
  if (!token) return res.send("Authoration Failed");
  jwt.verify(token, process.env.JWT, (err, user) => {
    if (err) return res.send("Invalid token");
    req.user = user;
    next();
  });
};
module.exports = ProtectLogin;
