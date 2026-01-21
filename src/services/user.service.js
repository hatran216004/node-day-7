const { userModel } = require('@/models');
const paginationService = require('./pagination.service');
const AppError = require('@/utils/AppError');
const { HTTP_STATUS } = require('@/config/constants');

class UserService {
  async search(query) {
    if (!query) {
      throw new AppError('Query is required', HTTP_STATUS.BAD_REQUEST);
    }

    const users = await userModel.search(query);
    return users;
  }

  async getOne(id) {
    const user = await userModel.findById(id);
    return user;
  }
}

module.exports = new UserService();
