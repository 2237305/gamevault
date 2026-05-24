/**
 * Custom Middleware: POST Request Logger
 * Logs every successful POST request with timestamp and user ID (Requirement #5)
 */
function logMiddleware(req, res, next) {
  if (req.method !== 'POST') return next();

  // Intercept response to log only successful POSTs (2xx status)
  const originalJson = res.json.bind(res);
  res.json = function (data) {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      const userId = req.session?.userId || 'unauthenticated';
      console.log(
        `[POST LOG] ${new Date().toISOString()} | Route: ${req.originalUrl} | User: ${userId}`
      );
    }
    return originalJson(data);
  };

  next();
}

module.exports = logMiddleware;
