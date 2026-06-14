import { PhoneInput, parseCountry } from "react-international-phone";
import "react-international-phone/style.css";
import { getExampleNumber, parsePhoneNumberFromString, getCountryCallingCode } from "libphonenumber-js";
import examples from "libphonenumber-js/mobile/examples";
import { PhoneNumberUtil } from "google-libphonenumber";
const CustomPhone = ({ Input, HandleChange, setmaxlength, maxlength, Label }) => {
  const phoneUtil = PhoneNumberUtil.getInstance();
  const isPhoneValid = (phone) => {
    try {
      let valid = phoneUtil.isValidNumber(
        phoneUtil.parseAndKeepRawInput(phone),
      );
      return valid;
    } catch (error) {
      return error;
    }
  };
  return (
    <div>
      <label className="font-medium pb-1 text-sm block text-gray-700">Phone Number</label>
      <PhoneInput
        value={Input}
        disableDialCodeAndPrefix={true}
        showDisabledDialCodeAndPrefix
        onChange={(e, data) => {

          const exampleMobile = getExampleNumber(
            data.country.iso2.toUpperCase(),
            examples,
          );
          let format = exampleMobile.formatNational()
          let fullcode = data.country.dialCode + data.inputValue
          let phoneval = isPhoneValid(`+${fullcode}`)
          let hidden = format.replace(/\d/g, "0")
          let PhoneValid = { max: format.length, phoneval,hidden, value:data.inputValue, e };
          HandleChange(PhoneValid)
          setmaxlength(PhoneValid)

        }}

        inputStyle={{
          width: "100vh",
          height: "42px",
          paddingLeft: 10,
          fontSize: 16,
          border: maxlength?.value && maxlength?.max != maxlength?.value?.length && "1px solid red"
        }}
        inputClassName="block w-full px-3 "
        countrySelectorStyleProps={{
          dropdownStyleProps: {
            style: { outline: "none" },
          },
          buttonStyle: { width: "50px", height: "42px", paddingLeft: 0 },
        }}
        allowMaskOverflow={true}
        inputProps={{
          Maxlength: maxlength?.max,
          placeholder: new Array(1).fill(maxlength?.hidden).join(" "),
        }}
      /></div>
  );
};

export default CustomPhone;
