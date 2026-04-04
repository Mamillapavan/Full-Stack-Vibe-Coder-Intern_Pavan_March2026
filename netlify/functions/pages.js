const { getDb } = require("./db");
const { verifyToken } = require("./auth");
const { ObjectId } = require("mongodb");

// ✅ Helper: JSON response
const res = (status, body) => ({
  statusCode: status,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

// ✅ Guest user
const getOrCreateGuestUser = async () => {
  const db = await getDb();
  const guestEmail = "guest@local";

  let user = await db.collection("users").findOne({ email: guestEmail });

  if (!user) {
    const result = await db.collection("users").insertOne({
      email: guestEmail,
      passwordHash: "",
      createdAt: new Date(),
    });
    user = { _id: result.insertedId };
  }

  return { userId: user._id.toString() };
};

// ✅ Auth or guest
const getUser = async (event) => {
  const user = verifyToken(event);
  return user || (await getOrCreateGuestUser());
};

// ✅ Slug uniqueness fix
const generateUniqueSlug = async (pages, baseSlug) => {
  let slug = baseSlug;
  let count = 1;

  while (await pages.findOne({ slug })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  return slug;
};

exports.handler = async (event) => {
  try {
    const { httpMethod, path } = event;
    const db = await getDb();
    const pages = db.collection("pages");

    const user = await getUser(event);

    const parts = path.split("/").filter(Boolean);
    const id = parts[2];
    const action = parts[3];

    // ===========================
    // ✅ GET - LIST / SINGLE
    // ===========================
    if (httpMethod === "GET") {
      if (!id) {
        const list = await pages
          .find({ userId: user.userId })
          .sort({ createdAt: -1 })
          .toArray();

        return res(200, list);
      }

      const page = await pages.findOne({
        _id: new ObjectId(id),
        userId: user.userId,
      });

      if (!page) return res(404, { error: "Page not found" });

      return res(200, page);
    }

    // ===========================
    // ✅ POST - CREATE / ACTIONS
    // ===========================
    if (httpMethod === "POST") {
      const data = JSON.parse(event.body || "{}");

      // CREATE PAGE
      if (!id) {
        const { title, slug } = data;

        if (!title || !slug) {
          return res(400, { error: "Title and slug required" });
        }

        const uniqueSlug = await generateUniqueSlug(pages, slug);

        const result = await pages.insertOne({
          userId: user.userId,
          title,
          description: data.description || "",
          buttonText: data.buttonText || "",
          buttonLink: data.buttonLink || "",
          theme: data.theme || "dark",
          slug: uniqueSlug,
          features: data.features || [],
          gallery: data.gallery || [],
          published: false,
          views: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        const page = await pages.findOne({ _id: result.insertedId });
        return res(201, page);
      }

      // PUBLISH
      if (action === "publish") {
        await pages.updateOne(
          { _id: new ObjectId(id), userId: user.userId },
          { $set: { published: true, updatedAt: new Date() } }
        );
        return res(200, { message: "Published" });
      }

      // UNPUBLISH
      if (action === "unpublish") {
        await pages.updateOne(
          { _id: new ObjectId(id), userId: user.userId },
          { $set: { published: false, updatedAt: new Date() } }
        );
        return res(200, { message: "Unpublished" });
      }

      // DUPLICATE
      if (action === "duplicate") {
        const original = await pages.findOne({
          _id: new ObjectId(id),
          userId: user.userId,
        });

        if (!original) return res(404, { error: "Page not found" });

        const newSlug = await generateUniqueSlug(
          pages,
          original.slug + "-copy"
        );

        const copy = {
          ...original,
          _id: undefined,
          slug: newSlug,
          title: original.title + " (Copy)",
          published: false,
          views: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        const result = await pages.insertOne(copy);
        const newPage = await pages.findOne({ _id: result.insertedId });

        return res(201, newPage);
      }
    }

    // ===========================
    // ✅ PUT - UPDATE
    // ===========================
    if (httpMethod === "PUT" && id) {
      const data = JSON.parse(event.body || "{}");

      const existing = await pages.findOne({
        _id: new ObjectId(id),
        userId: user.userId,
      });

      if (!existing) return res(403, { error: "Forbidden" });

      await pages.updateOne(
        { _id: new ObjectId(id) },
        {
          $set: {
            ...data,
            updatedAt: new Date(),
          },
        }
      );

      const updated = await pages.findOne({ _id: new ObjectId(id) });
      return res(200, updated);
    }

    return res(405, { error: "Method Not Allowed" });

  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};