const { getDb } = require("./db");

// ✅ Helper response
const res = (status, body) => ({
  statusCode: status,
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  try {
    // ✅ Allow only GET
    if (event.httpMethod !== "GET") {
      return res(405, { error: "Method Not Allowed" });
    }

    const { slug } = event.queryStringParameters || {};

    // ❌ Missing slug
    if (!slug) {
      return res(400, { error: "Missing slug" });
    }

    const db = await getDb();

    // ✅ Only fetch published page
    const page = await db.collection("pages").findOne({
      slug: slug.trim(),
      published: true,
    });

    if (!page) {
      return res(404, { error: "Page not found" });
    }

    return res(200, {
      success: true,
      page,
    });

  } catch (error) {
    console.error(error);

    return res(500, {
      error: error.message,
    });
  }
};