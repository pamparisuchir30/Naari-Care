const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'naaricare_secret_2025';

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized – missing token' });
  }
  try {
    const token = auth.slice(7);
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Unauthorized – invalid token' });
  }
}

module.exports = { authMiddleware, JWT_SECRET };
