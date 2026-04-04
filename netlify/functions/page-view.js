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
    const { slug } = JSON.parse(event.body || "{}");

    // ✅ Validation
    if (!slug) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Missing slug" }),
      };
    }

    const db = await getDb();

    // ✅ Only count views for published pages
    const update = await db.collection("pages").updateOne(
      { slug: slug.trim(), published: true },
      { $inc: { views: 1 } }
    );

    if (!update.modifiedCount) {
      return {
        statusCode: 404,
        body: JSON.stringify({ error: "Page not found or not published" }),
      };
    }

    // ✅ Get updated views
    const page = await db.collection("pages").findOne({
      slug: slug.trim(),
    });

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        success: true,
        views: page.views || 0,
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