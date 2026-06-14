const mongoose = require("mongoose");
exports.db = mongoose
  .connect(process.env.MONGODB)
  .then(() => console.log("successfully connected mongodb"))
  .catch((err) => console.log(err.message));
