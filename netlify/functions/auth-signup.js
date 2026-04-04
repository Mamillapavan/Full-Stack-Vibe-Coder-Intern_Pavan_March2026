const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getDb } = require("./db");

const JWT_SECRET = "your-secret-key"; // ⚠️ move to env later

exports.handler = async (event) => {
  // ✅ Allow only POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  try {
    const { email, password } = JSON.parse(event.body);

    // ✅ Validation
    if (!email || !password) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          error: "Email and password are required",
        }),
      };
    }

    const db = await getDb();

    // ✅ Check if user already exists
    const existingUser = await db.collection("users").findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return {
        statusCode: 409,
        body: JSON.stringify({ error: "User already exists" }),
      };
    }

    // ✅ Hash password
    const hashed = bcrypt.hashSync(password, 10);

    const result = await db.collection("users").insertOne({
      email: email.toLowerCase().trim(),
      passwordHash: hashed,
      createdAt: new Date(),
    });

    // ✅ Create JWT (auto login after signup)
    const token = jwt.sign(
      { userId: result.insertedId.toString(), email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return {
      statusCode: 201,
      headers: {
        "Content-Type": "application/json",

        // ✅ Set cookie
        "Set-Cookie": `token=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7}`,
      },
      body: JSON.stringify({
        message: "User created successfully",
        user: { id: result.insertedId, email },
        token,
      }),
    };

  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};