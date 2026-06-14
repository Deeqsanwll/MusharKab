const mongoose = require("mongoose");
const { Schema, model } = mongoose;
const userschema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    publickey: { type: String, required: true },
    phone: { type: String, required:true, unique: true },
    otp:{type:Number,required:true}
  },
  { timestamps: true },
);
exports.user = model("user", userschema);
