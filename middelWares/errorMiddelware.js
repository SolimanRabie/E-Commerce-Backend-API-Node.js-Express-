const ApiError = require('../utils/apiError');

//********Error Handling in Development Mode Start********/
const sendErrorForDev = (err, res) => {
  res.status(err.statusCode).send({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
};
//********Error Handling in Development Mode End********/

//********Error Handling in Production Mode Start********/

const sendErrorForProduction = (err, res) => {
  res.status(err.statusCode).send({
    status: err.status,
    message: err.message,
  });
};
//********Error Handling in Production Mode End********/

//handleJwtInvalidSignature
const handleJwtInvalidSignature = () =>
  new ApiError('invalid token please login again ,,,', 401);
//handleJwtInvalidExpired
const handleJwtInvalidExpired = () =>
  new ApiError('token is expired please login again ,,,', 401);

const globalError = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-use-before-define
    sendErrorForDev(err, res);
  } else {
    if (err.name === 'JsonWebTokenError') {
      err = handleJwtInvalidSignature();
    }
    if (err.name === 'tokenExpiredError') {
      err = handleJwtInvalidExpired();
    }
    // eslint-disable-next-line no-use-before-define
    sendErrorForProduction(err, res);
  }
};

module.exports = globalError;
