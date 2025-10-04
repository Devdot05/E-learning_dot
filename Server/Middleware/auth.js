// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
require("dotenv").config();
const ACCESS_KEY = process.env.ACCESS_SECRET_TOKEN;

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Extract after "Bearer"
  // console.log(token);
  console.log(authHeader);
  
  

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, ACCESS_KEY);
    req.user = decoded; // now you have { id, role } from generateTokens()
    console.log(decoded);
    
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;
