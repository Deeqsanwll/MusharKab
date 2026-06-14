import { AiOutlineLoading3Quarters } from "react-icons/ai";
const Custombtn = (data) => {
  let info = new Array(Math.floor(Math.random() * 6 + 1)).fill("");
  let { disable, loading = true, keyboard, space, Input } = data;
  let dis = disable
    ? `opacity-20  bg-blue-500 `
    : info?.length === 1
      ? " bg-sky-500"
      : info?.length === 2
        ? " bg-green-500"
        : info?.length === 3
          ? " bg-gray-500"
          : info?.length === 4
            ? " bg-blue-500"
            : info?.length === 5
              ? "  bg-slate-800"
              : info?.length === 6
                ? " bg-indigo-500"
                : "bg-indigo-600";

  return (
    <div
      class={`group ${space}   relative flex w-full justify-center rounded-lg border border-transparent ${dis} px-4 py-2 text-sm font-medium text-white hover:${dis} focus:outline-none focus:ring-2 focus:${dis} focus:ring-offset-2"`}
    >
      {loading ? (

        <div className="flex capitalize text-lg pointer-events-none font-bold items-center gap-2 px-4 justify-center w-full ">
          <svg
            className="h-5 w-5 animate-spin text-white"
            fill="none"
            viewBox="0 0 24 24"

          >
            <circle
              cx="12"
              cy="12"
              className="opacity-25"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042  1.135 5.824 3 7.938l3-2.647z"

            />
          </svg>
          <span>

            {Input}</span>
        </div>
      ) : (
        <button>{keyboard}</button>
      )}
    </div>
  );
};

export default Custombtn;
