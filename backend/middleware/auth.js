import jwt from 'jsonwebtoken';

// Checks the "Authorization: Bearer <token>" header and sets req.userId
export default function protect(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: 'Please log in again' });
  }
}
