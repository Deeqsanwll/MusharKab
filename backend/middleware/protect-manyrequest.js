const rateLimit = require("express-rate-limit");
const Generatetoken = require("../utils/gentoken");
const configureRateLimit = (time, max) => {
  let formattime = time * 1000;
  return rateLimit({
    windowMs: formattime,
    max: max,
    handler: async(req, res, next) => {
      console.log(formattime)
      let attempscount =await Generatetoken({time:time},res)
      res.send({success:true,message:"Too many login attempts. Locked out.",attempscount});
    },
  });
};

module.exports = configureRateLimit;
