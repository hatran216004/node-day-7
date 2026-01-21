const responseFormat = (_, res, next) => {
  res.success = (data, status = 200, rest = {}) => {
    res.status(status).json({
      status: 'success',
      data,
      ...rest
    });
  };

  res.error = (message, status, error = null) => {
    res.status(status).json({
      status: 'error',
      error,
      message
    });
  };

  next();
};

module.exports = responseFormat;
