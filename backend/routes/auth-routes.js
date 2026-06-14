const express = require("express");
const router = express.Router();
const auth = require("../controllers/auth-controller");
const islogin = require("../middleware/protect-islogin");
const Protectvalidation = require("../middleware/protect-validation");
const Limiter=require("../middleware/protect-manyrequest")



fetch('https://ipapi.co')
  .then(res => res.json())
    .then(data => {
        console.log(`Your country is: ${data.country_name}`);
          })
            .catch(err => console.error("Error fetching data:", err));




router
  .post("/Signup",Protectvalidation,Limiter(3*30,1) ,auth.Signup)
  .post("/Signin", auth.Signin)
  .post("/Logout", islogin, auth.Logout)
  .post("/verifyotp", auth.Verifyotp);

module.exports = router;