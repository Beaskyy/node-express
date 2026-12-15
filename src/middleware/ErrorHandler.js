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
  "08000": {
    statusCode: 503,
    message: "Database connection is unavailable",
  },
  "08001": {
    statusCode: 503,
    message: "Unable to connect to the database",
  },
  "08003": {
    statusCode: 503,
    message: "Database connection is unavailable",
  },
  "08006": {
    statusCode: 503,
    message: "Database connection was lost",
  },
};

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const pgError = postgresErrors[err.code];

  const statusCode =
    pgError?.statusCode ?? (err.isOperational ? err.statusCode : 500);

  const message =
    pgError?.message ??
    (err.isOperational ? err.message : "Something went wrong");

  const status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";

  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    status,
    message,
  });
};

export default errorHandler;
