const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_replace_in_prod";

exports.handler = async (event) => {
  // 🔹 Allow only POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: corsHeaders(),
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  try {
    let body = {};
    try {
      body = JSON.parse(event.body || "{}");
    } catch (_) {}

    const { email, password } = body;

    // 🔹 Validation
    if (!email || !password) {
      return {
        statusCode: 400,
        headers: corsHeaders(),
        body: JSON.stringify({
          error: "Email and password are required",
        }),
      };
    }

    // 🔥 TEMP USER (for testing only)
    const fakeUser = {
      _id: "123",
      email: "test@gmail.com",
      passwordHash: bcrypt.hashSync("123456", 10),
    };

    const user =
      email.toLowerCase().trim() === fakeUser.email ? fakeUser : null;

    if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
      return {
        statusCode: 401,
        headers: corsHeaders(),
        body: JSON.stringify({ error: "Invalid credentials" }),
      };
    }

    // 🔹 Generate JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return {
      statusCode: 200,
      headers: {
        ...corsHeaders(),
        "Set-Cookie": `token=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${
          60 * 60 * 24 * 7
        }`,
      },
      body: JSON.stringify({
        message: "Logged in",
        user: { id: user._id, email: user.email },
        token,
      }),
    };
  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      headers: corsHeaders(),
      body: JSON.stringify({ error: error.message }),
    };
  }
};

// 🔹 CORS helper (IMPORTANT)
function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  };
}