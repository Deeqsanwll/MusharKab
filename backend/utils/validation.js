const joi = require("joi");

const Phone = (info) =>{
  let phone = joi.object({ phone: joi.string().required().max(15).min(info?.data?.max).messages({
    "string.min":`Too Short Your Phone Number`,
    "string.empty":`Enter Your Phone Number`
  }) });
  let { error } = phone.validate({ phone: info?.data?.value });
  return error;
};
const Name = (value) => {
  let name = joi.object({
    name: joi.string().required().min(3).messages({
      "string.empty": `Enter Your Name`,
      "string.min": `"name"   should have 3 character`,
      "any.required": `"name" is required`,
    }),
  });

  let { error } = name.validate({ name: value });
  return error;
};
const Email = (value) => {
  let email = joi.object({
    email: joi.string().required().min(3).email().trim().messages({
      "string.empty": `Enter Your E-mail`,
      "string.min": `"email"   should have 3 character`,
      "string.email": `"email" Add  @gmail.com`,
      "any.required": `"email" is required`,
    }),
  });

  let { error } = email.validate({ email: value });
  return error;
};
const Password = (value) => {
  let password = joi.object({
    password: joi.string().required().min(6).messages({
      "string.empty": `Enter Your Password`,
      "string.min": `"password"   should have 6 character`,
      "any.required": `"password" is required`,
    }),
  });

  let { error } = password.validate({ password: value });
  return error;
};
module.exports = { Name, Email, Password, Phone };
