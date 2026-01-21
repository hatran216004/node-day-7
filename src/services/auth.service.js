const {
  BCRYPT_SALT_ROUNDS,
  ACCESS_TOKEN_TTL_SECONDS,
  HTTP_STATUS,
  ERROR_MESSAGES,
  REFRESH_TOKEN_TTL_DAYS
} = require('@/config/constants');

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const jwtConfig = require('@/config/jwt');
const { userModel, refreshTokenModel, revokedTokenModel } = require('@/models');
const { createRandomString } = require('@/utils/string');
const AppError = require('@/utils/AppError');
const emailService = require('./email.service');
const queueService = require('./queue.service');

class AuthService {
  generateTokens(userId) {
    return {
      accessToken: jwt.sign({ sub: userId }, jwtConfig.authSecret, {
        expiresIn: ACCESS_TOKEN_TTL_SECONDS
      }),
      refreshToken: createRandomString()
    };
  }

  async register(email, plainPassword) {
    try {
      if (!email || !plainPassword) {
        throw new AppError(
          'Email and password is required',
          HTTP_STATUS.UNPROCESSABLE_ENTITY
        );
      }

      const hashPassword = await bcrypt.hash(plainPassword, BCRYPT_SALT_ROUNDS);
      const insertId = await userModel.create(email, hashPassword);

      const newUser = {
        id: insertId,
        email
      };

      await queueService.push({
        type: 'sendVerificationEmail',
        payload: newUser
      });

      return newUser;
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new AppError('Email already exists', HTTP_STATUS.CONFLICT);
      }
      throw error;
    }
  }

  async login(email, plainPassword) {
    if (!email || !plainPassword) {
      throw new AppError(
        'Email and password is required',
        HTTP_STATUS.UNPROCESSABLE_ENTITY
      );
    }

    const user = await userModel.findByEmail(email);
    const isEmailVerified = await userModel.isEmailVerified(user.id);

    if (!isEmailVerified) {
      throw new AppError('Email is not verified', HTTP_STATUS.FORBIDDEN);
    }

    if (!user || !(await bcrypt.compare(plainPassword, user.password))) {
      throw new AppError('Incorrect email or pasword', HTTP_STATUS.BAD_REQUEST);
    }

    const { accessToken, refreshToken } = this.generateTokens(user.id);

    await refreshTokenModel.create({
      userId: user.id,
      token: refreshToken,
      expiresAt: new Date(
        Date.now() + REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000
      )
    });

    return { user, accessToken, refreshToken };
  }

  async logout(userId, accessToken, refreshtoken) {
    if (!accessToken || !refreshtoken) {
      throw new AppError(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
    }

    await revokedTokenModel.revoke(userId, accessToken);
    await refreshTokenModel.revoke(refreshtoken);
  }

  async refreshToken(token) {
    if (!token) {
      throw new AppError('Refresh token is required', HTTP_STATUS.BAD_REQUEST);
    }

    const userId = await refreshTokenModel.findValidRefreshTokenByToken(token);

    if (!userId) {
      throw new AppError(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
    }

    await refreshTokenModel.revoke(token);

    const { accessToken, refreshToken } = this.generateTokens(userId);

    await refreshTokenModel.create({
      userId,
      token: refreshToken,
      expiresAt: new Date(
        Date.now() + REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000
      )
    });

    return { accessToken, refreshToken };
  }

  async verifyEmail(token) {
    if (!token) {
      throw new AppError(ERROR_MESSAGES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
    }

    const { sub: userId } = jwt.verify(token, jwtConfig.emailSecret);
    const affectedRows = await userModel.markEmailAsVerified(userId);
    return affectedRows;
  }

  async changePassword({
    currentPassword,
    newPassword,
    confirmPassword,
    user
  }) {
    if (!newPassword || !confirmPassword || !currentPassword) {
      throw new AppError(
        'Current password, new password and confirm password are required',
        HTTP_STATUS.BAD_REQUEST
      );
    }

    if (newPassword !== confirmPassword) {
      throw new AppError(
        'Password and confirm password does not match',
        HTTP_STATUS.BAD_REQUEST
      );
    }

    const hashPassword = await userModel.findPasswordById(user.id);
    if (!(await bcrypt.compare(currentPassword, hashPassword))) {
      throw new AppError(
        'Incorrect current password',
        HTTP_STATUS.UNAUTHORIZED
      );
    }

    const newHashPassword = await bcrypt.hash(newPassword, BCRYPT_SALT_ROUNDS);

    const passwordChangeAt = new Date();
    const affectedRows = await userModel.updatePassword(
      newHashPassword,
      user.id,
      passwordChangeAt
    );

    await queueService.push({
      type: 'sendPasswordChangeEmail',
      payload: {
        user,
        passwordChangeAt
      }
    });
    return affectedRows;
  }
}

module.exports = new AuthService();
