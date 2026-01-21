const userService = require('@/services/user.service');

const search = async (req, res) => {
  const query = req.query.q;
  const users = await userService.search(query);
  res.success(users);
};

const getCurrentUser = (req, res) => {
  res.success(req.user);
};

const userController = {
  search,
  getCurrentUser
};

module.exports = userController;
