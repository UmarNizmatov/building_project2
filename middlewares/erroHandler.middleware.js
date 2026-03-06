const errorHandler = (err, req, res, next) => {
  if (!Number.isInteger(err.status)) err.status = 500;
  res.status(err.status).json({
    success: false,
    message: err.message,
    error: err,
  });
  next();
};
export default errorHandler;
