function Custominput({
  Label,
  HashpassIcon,
  Icons,
  HandleHidePass,
  Type,
  Input,
  Keyboard,
  HandleChange,
  Hashpass,
}) {
  return (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          {Label}
        </label>
        <div className="relative ">
          <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none text-gray-400">
            {Icons}
          </div>

          <input
            type={Type}
            placeholder={Keyboard}
            value={Input}
            onChange={HandleChange}
            inputMode={Label === "E-mail" && "email"}
            type={!Hashpass && Type == "password" ? "password" : "text"}
            className={`block w-full mt-1  rounded-md border border-gray-300 text-gray-900 pl-12 ${Type === "password" && "pr-12"}  px-3 py-2 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm`}
          />

          {Type === "password" && (
            <div
              onClick={HandleHidePass}
              className="absolute inset-y-0 right-0 flex items-center pr-3 z-50 text-gray-400"
            >
              {HashpassIcon}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Custominput;
