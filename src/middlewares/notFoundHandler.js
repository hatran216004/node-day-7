const { ERROR_MESSAGES, HTTP_STATUS } = require('@/config/constants');

const notFound = (_, res) => {
  res.error(ERROR_MESSAGES.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
};

module.exports = notFound;
