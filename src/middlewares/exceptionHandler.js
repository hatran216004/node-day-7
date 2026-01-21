const { ERROR_MESSAGES, HTTP_STATUS } = require('@/config/constants');
const AppError = require('@/utils/AppError');
const { JsonWebTokenError } = require('jsonwebtoken');

const exceptionHandler = (err, req, res, next) => {
  let errorMessage = err.message ?? ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
  let statusCode = err.statusCode ?? HTTP_STATUS.INTERNAL_SERVER_ERROR;

  if (err instanceof JsonWebTokenError) {
    errorMessage = ERROR_MESSAGES.UNAUTHORIZED;
    statusCode = HTTP_STATUS.UNAUTHORIZED;
  }

  res.error(errorMessage, statusCode, err);
};

module.exports = exceptionHandler;
