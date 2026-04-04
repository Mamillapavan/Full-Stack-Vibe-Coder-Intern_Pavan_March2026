exports.handler = async (event) => {
  // ✅ Allow only POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",

      // ✅ Clear cookie properly
      "Set-Cookie": "token=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0",
    },
    body: JSON.stringify({
      message: "Logged out successfully",
    }),
  };
};