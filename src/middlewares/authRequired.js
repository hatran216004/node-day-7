const jwt = require('jsonwebtoken');
const { userModel, revokedTokenModel } = require('@/models');
const jwtConfig = require('@/config/jwt');
const AppError = require('@/utils/AppError');
const { ERROR_MESSAGES, HTTP_STATUS } = require('@/config/constants');

const authRequired = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
  }

  const token = authHeader.split(' ')[1];
  const isExistToken = await revokedTokenModel.findByToken(token);

  if (!token || isExistToken) {
    throw new AppError(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
  }

  const decoded = jwt.verify(token, jwtConfig.authSecret);

  const user = await userModel.findById(decoded.sub);
  req.user = user;

  next();
};

module.exports = authRequired;
