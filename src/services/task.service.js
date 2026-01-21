const { HTTP_STATUS } = require('@/config/constants');
const { taskModel } = require('@/models');
const AppError = require('@/utils/AppError');
const paginationService = require('./pagination.service');
const userService = require('./user.service');

class TaskService {
  model = taskModel;

  constructor() {
    paginationService.apply(this);
  }

  async create(title, userId) {
    if (!title || !userId) {
      throw new AppError(
        'Title and userId is required',
        HTTP_STATUS.UNPROCESSABLE_ENTITY
      );
    }

    const user = await userService.getOne(userId);

    if (!user) {
      throw new AppError(
        `User not found with id: ${userId}`,
        HTTP_STATUS.NOT_FOUND
      );
    }

    const insertId = await taskModel.create(title, userId);
    return insertId;
  }

  async getOne(id) {
    const task = await taskModel.findOne(id);

    if (!task) {
      throw new AppError(
        `Task not found with id: ${id}`,
        HTTP_STATUS.NOT_FOUND
      );
    }

    return task;
  }

  async update(id, { title, isCompleted }) {
    if (!title) {
      throw new AppError(`Title is required`, HTTP_STATUS.UNPROCESSABLE_ENTITY);
    }

    if (isCompleted !== undefined && isCompleted !== null) {
      isCompleted = isCompleted ? 1 : 0;
    }

    const affectedRows = await taskModel.update(id, { title, isCompleted });
    return affectedRows;
  }

  async delete(id) {
    await taskModel.destroy(id);
  }
}

module.exports = new TaskService();
