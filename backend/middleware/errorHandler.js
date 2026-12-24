export function errorHandler(error, _req, res, _next) {
  console.error(error);
  const status = error.status || 500;
  res.status(status).json({
    message: status === 500 ? "An unexpected server error occurred." : error.message,
  });
}
