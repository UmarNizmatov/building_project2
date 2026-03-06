const respsonse = (res, status, message, data, success = true) => {
  res.status(status || 500).json({
    success,
    message,
    data,
  });
};
export default respsonse;
