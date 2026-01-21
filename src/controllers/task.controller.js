const { HTTP_STATUS } = require('@/config/constants');
const taskService = require('@/services/task.service');

const getAll = async (req, res) => {
  const page = req.body.page;
  const limit = req.body.limit;
  const { rows, pagination } = await taskService.pagination(page, limit);
  res.success({ tasks: rows, pagination });
};

const getOne = async (req, res) => {
  const task = await taskService.getOne(Number(req.params.id));
  res.success(task);
};

const create = async (req, res) => {
  const insertId = await taskService.create(req.body.title, req.body.userId);
  res.success({ insertId }, HTTP_STATUS.CREATED);
};

const update = async (req, res) => {
  const { title, isCompleted } = req.body;
  const affectedRows = await taskService.update(Number(req.params.id), {
    title,
    isCompleted
  });
  res.success({ affectedRows });
};

const deleteOne = async (req, res) => {
  await taskService.delete(Number(req.params.id));
  res.success(null, HTTP_STATUS.NO_CONTENT);
};

const taskController = {
  create,
  getOne,
  getAll,
  update,
  deleteOne
};

module.exports = taskController;
