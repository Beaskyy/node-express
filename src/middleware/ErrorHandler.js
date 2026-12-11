const postgresErrors = {
  23505: {
    statusCode: 409,
    message: "A record with this value already exists",
  },
  23503: {
    statusCode: 409,
    message: "This operation conflicts with an existing relationship",
  },
  23502: {
    statusCode: 400,
    message: "A required field is missing",
  },
  "22P02": {
    statusCode: 400,
    message: "Invalid value supplied",
  },
};

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const pgError = postgresErrors[err.code];

  const statusCode =
    pgError?.statusCode ??
    (err.isOperational ? err.message : "Something went wrong");

  const message =
    pgError?.message ??
    (err.isOperational ? err.message : "Something went wrong");

  const status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";

  // Log the original error for developers

  if (status >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    status,
    message,
  });
};

export default errorHandler;
