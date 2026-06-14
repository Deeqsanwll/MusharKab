const Token = (token) => {
  if (!token) return;
  const decoded = JSON.parse(atob(token.split(".")[1]));
  const currentTime = Math.floor(Date.now() / 1000);
  return { decoded, currentTime };
};

export default Token;
