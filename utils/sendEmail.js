// eslint-disable-next-line import/no-extraneous-dependencies
const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // 1) Create a transporter  => service for send email like gmail,mailgun,mailtrap,sendGrid
  // 2) Define email options like => (from , to ,subject , email contant)
  // 3) Send email

  // (1)
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT, // if secure = false --> port=587 , if secure=true --> port=465
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // (2)
  const mailOpts = {
    from: 'E-Shop App <solimanscurt@gmail.com>',
    to: options.email,
    subject: options.subject,
    text: options.message,
  };
  console.log('mailOpts', mailOpts);

  // (3)
  await transporter.sendMail(mailOpts);
};

module.exports = sendEmail;
