const errorHandler = (err, req, res, next) => {
  return res
    .status(err.status || 500)
    .json({ message: err || "Something went wrong, try again" });
};

module.exports = errorHandler;
