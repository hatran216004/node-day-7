const jwt = require('jsonwebtoken');
const ejs = require('ejs');
const path = require('path');

const transporter = require('@/config/email');
const jwtConfig = require('@/config/jwt');

const { VERIFY_EMAIL_TOKEN_TTL_SECONDS } = require('@/config/constants');

class EmailService {
  basePath = path.join(process.cwd(), 'src/view/');

  constructor(
    from = 'Ha Tran <qiqisokiu.321@gmail.com>',
    supportEmail = 'hatmf8@fullstack.edu.vn',
    appName = 'Node day 7'
  ) {
    this.from = from;
    this.supportEmail = supportEmail;
    this.appName = appName;
  }

  async sendVerifyEmail(user) {
    const token = jwt.sign({ sub: user.id }, jwtConfig.emailSecret, {
      expiresIn: VERIFY_EMAIL_TOKEN_TTL_SECONDS
    });

    const html = await ejs.renderFile(`${this.basePath}verify-email.ejs`, {
      email: user.email,
      verifyLink: `${process.env.CLIENT_URL}?token=${token}`,
      expireTime: 2,
      supportEmail: this.supportEmail,
      appName: this.appName
    });

    const info = await transporter.sendMail({
      from: this.from,
      to: user.email,
      subject: 'Xác thực địa chỉ email của bạn',
      html
    });
    return info;
  }

  async sendPasswordChangeEmail({ user, passwordChangeAt }) {
    const html = await ejs.renderFile(`${this.basePath}change-password.ejs`, {
      email: user.email,
      changedAt: passwordChangeAt.toLocaleString('vi-VN', {
        hour12: false
      }),
      supportEmail: this.supportEmail,
      appName: this.appName
    });

    const info = await transporter.sendMail({
      from: this.from,
      to: user.email,
      subject: 'Mật khẩu của bạn đã được thay đổi',
      html
    });
    return info;
  }
}

module.exports = new EmailService();
