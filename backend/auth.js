const jwt = require("jsonwebtoken");

const SECRET = "mysecret";

function generateToken(user) {
  return jwt.sign(user, SECRET, { expiresIn: "1h" });
}

function verifyToken(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) return res.status(401).send("No token");

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).send("Invalid token");
  }
}

module.exports = { generateToken, verifyToken };