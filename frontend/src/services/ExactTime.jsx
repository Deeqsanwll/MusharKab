

const formattime = (second) => {
  let minutes = Math.floor(second / 60);
  let currenttime = Math.floor(second % 60);

  return `${minutes?.toString().padStart(2, "0")}:${currenttime
    ?.toString()
    .padStart(2, "0")}`;
};

export {  formattime };
