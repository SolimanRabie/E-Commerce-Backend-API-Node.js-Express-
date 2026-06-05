const jwt = require('jsonwebtoken');

// ***Create Token Start***//
const createToken = (payload) =>
  jwt.sign({ userId: payload }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRE_TIME,
  });

// ***Create Token End***//

module.exports = createToken;
