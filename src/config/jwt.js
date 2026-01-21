const jwtConfig = {
  authSecret: process.env.AUTH_JWT_SECRET,
  emailSecret: process.env.EMAIL_JWT_SECRET
};

module.exports = jwtConfig;
