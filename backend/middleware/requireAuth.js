/**
 * Middleware: requireAuth
 * Protects routes — returns 401 if user is not logged in via session
 */
function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ message: 'Unauthorized. Please log in.' });
  }
  next();
}

module.exports = requireAuth;
