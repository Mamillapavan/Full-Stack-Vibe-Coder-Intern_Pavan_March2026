const { getDb } = require("./db");

exports.handler = async (event) => {
  // ✅ Allow only POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  try {
    const { slug, name, email, message } = JSON.parse(event.body || "{}");

    // ✅ Basic validation
    if (!slug || !name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          error: "slug, name, email, message are required",
        }),
      };
    }

    // ✅ Trim inputs
    const cleanData = {
      slug: slug.trim(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    };

    // ✅ Email validation (basic)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanData.email)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Invalid email format" }),
      };
    }

    const db = await getDb();

    // ✅ Only allow published pages
    const page = await db.collection("pages").findOne({
      slug: cleanData.slug,
      published: true,
    });

    if (!page) {
      return {
        statusCode: 404,
        body: JSON.stringify({ error: "Page not found or not published" }),
      };
    }

    // ✅ Save submission
    const saved = await db.collection("contact_submissions").insertOne({
      pageId: page._id.toString(),
      name: cleanData.name,
      email: cleanData.email,
      message: cleanData.message,
      createdAt: new Date(),
    });

    return {
      statusCode: 201,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        success: true,
        id: saved.insertedId,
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