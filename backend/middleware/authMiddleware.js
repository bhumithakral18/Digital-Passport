exports.verifyToken = (req, res, next) => {
  // Temporary mock user for testing until team's JWT middleware is merged
  req.user = {
    id: req.headers['x-user-id'] || '65f1a2b3c4d5e6f7a8b9c0d1',
    role: req.headers['x-user-role'] || 'user',
    startupId: req.headers['x-startup-id'] || '65f1a2b3c4d5e6f7a8b9c0d2'
  };
  next();
};