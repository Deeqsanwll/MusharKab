const emailjs = require("@emailjs/nodejs");
const { Verification_Email_Template } = require("./emailtemplate");
const juice = require("juice");
require("dotenv").config();
const moment = require("moment");
const sendmail = async (info) => {
  
  let { forget, updateinfo } = info;

  let data = {
    ...updateinfo._doc,
    sender: process.env.Email,
    isverify: forget ? "Change Your Password!" : "Verify Your Email",
    signup: forget
      ? "Kindly , If You want to Forget Your password easily  Follow these steps: <br\>- make  strong password with character & alphanemuric<br\>- Don't share your password anyone!   <br/><h5> Change Your Password By Entering Verification Code <\h5>"
      : `Thank you for signup MusharKab at ${moment(updateinfo.CreatedAt).format("LLL")} please confirm your email address by entering verification code below :`,
  };
  const inlinedHtml = juice(
    Verification_Email_Template.replace(/{(\w+)}/g, (match, key) => data[key]),
  );
  const templateParams = {
    to_email: updateinfo?.email,
    title: forget ? "Change Your Password" : "Verify Your Account",
    message: inlinedHtml,
    name: "MusharKab",
    email: process.env.Email,
    reply_email: "noreply@gmail.com",
  };

  try {
    const response = await emailjs.send(
      process.env.ServerID,
      process.env.TemplateID,
      templateParams,
      {
        publicKey: process.env.PublicKeyEmail,
        privateKey: process.env.PrivateKeyEmail,
      },
    );
    console.log("SUCCESS!", response.status);
  } catch (err) {
    console.log("Error", err);
  }
};

module.exports = sendmail;
