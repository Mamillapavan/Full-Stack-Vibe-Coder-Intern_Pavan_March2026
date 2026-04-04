const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_replace_in_prod";

exports.verifyToken = (event) => {
  // ✅ Handle both lowercase & uppercase headers
  const authHeader =
    event.headers?.authorization || event.headers?.Authorization;

  let token = null;

  // ✅ Check Bearer token
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.slice(7);
  }

  // ✅ Check cookie token
  else if (event.headers?.cookie) {
    const cookies = event.headers.cookie.split(";").map(c => c.trim());

    const tokenCookie = cookies.find(c => c.startsWith("token="));

    if (tokenCookie) {
      token = tokenCookie.split("=")[1];
    }
  }

  // ❌ No token
  if (!token) {
    return null;
  }

  try {
    // ✅ Verify JWT
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (error) {
    console.error("JWT Error:", error.message);
    return null;
  }
};