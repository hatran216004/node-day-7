const { HTTP_STATUS } = require('@/config/constants');
const authService = require('@/services/auth.service');

const register = async (req, res) => {
  const { email, id } = await authService.register(
    req.body.email,
    req.body.password
  );
  res.success({ email, id }, HTTP_STATUS.CREATED);
};

const login = async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.login(
    req.body.email,
    req.body.password
  );
  delete user.password;
  res.success({ user, access_token: accessToken, refresh_token: refreshToken });
};

const logout = async (req, res) => {
  const accessToken = req.headers.authorization.split(' ')?.[1];
  const refreshtoken = req.body?.refresh_token;
  await authService.logout(req.user.id, accessToken, refreshtoken);

  res.success(null, HTTP_STATUS.OK, { message: 'Logout successfully' });
};

const refreshToken = async (req, res) => {
  const { accessToken, refreshToken } = await authService.refreshToken(
    req.body.refresh_token
  );
  res.success({ access_token: accessToken, refresh_token: refreshToken });
};

const verifyEmail = async (req, res) => {
  const token = req.query.token;
  await authService.verifyEmail(token);

  res.success({ message: 'Verify email successfully' });
};

const changePassword = async (req, res) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;
  await authService.changePassword({
    currentPassword,
    newPassword,
    confirmPassword,
    user: req.user
  });

  res.success({ message: 'Change password successfully' });
};

const authController = {
  register,
  login,
  logout,
  refreshToken,
  verifyEmail,
  changePassword
};

module.exports = authController;
