const jwt=require("jsonwebtoken")
const Generatetoken = (user,res) => {
  const token = jwt.sign({ _id: user.id }, process.env.JWT, {
    expiresIn: user.time,
  })
  return token
};
module.exports=Generatetoken
