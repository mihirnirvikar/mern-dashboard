const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  // take token from cookies
  const token = req.cookies.token;

  // check if token is present
  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
