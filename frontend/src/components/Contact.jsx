import React, { useState } from "react";

export default function Contact({ pageSlug }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      setStatus("Please fill all fields ❗");
      return;
    }

    try {
      const response = await fetch("/api/page-contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug: pageSlug, // ✅ important
          name,
          email,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("Message Sent ✅");

      // ✅ Reset form
      setName("");
      setEmail("");
      setMessage("");

    } catch (err) {
      setStatus(err.message);
    }
  };

  return (
    <div className="px-6 py-16 text-center">
      <h2 className="text-2xl font-bold">Contact Us</h2>

      <input
        className="block w-full max-w-md mx-auto mt-4 p-3 rounded text-black"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="block w-full max-w-md mx-auto mt-2 p-3 rounded text-black"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <textarea
        className="block w-full max-w-md mx-auto mt-2 p-3 rounded text-black"
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="mt-4 px-6 py-3 bg-green-500 rounded-lg text-white hover:scale-105 transition"
      >
        Send Message
      </button>

      {status && (
        <p className="mt-3 text-sm text-white">
          {status}
        </p>
      )}
    </div>
  );
}