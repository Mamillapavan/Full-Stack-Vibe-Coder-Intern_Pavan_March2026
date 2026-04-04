const { getDb } = require("./db");

exports.handler = async (event) => {
  // ✅ Allow only GET (or POST if you prefer)
  if (event.httpMethod !== "GET") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  try {
    const db = await getDb();

    // ✅ Create indexes (safe if already exists)
    await db.collection("users").createIndex(
      { email: 1 },
      { unique: true }
    );

    await db.collection("pages").createIndex(
      { slug: 1 },
      { unique: true }
    );

    await db.collection("pages").createIndex(
      { userId: 1 }
    );

    await db.collection("contact_submissions").createIndex(
      { pageId: 1 }
    );

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "DB initialized successfully",
      }),
    };

  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message,
      }),
    };
  }
};