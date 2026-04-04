import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const [pages, setPages] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  // 🔹 Load pages
  React.useEffect(() => {
    const loadPages = async () => {
      try {
        const res = await fetch("/api/pages", {
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to load pages");

        const json = await res.json();
        setPages(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadPages();
  }, []);

  // 🔹 Publish / Unpublish
  const handlePublish = async (pageId, currentStatus) => {
    const endpoint = currentStatus
      ? `/api/pages/${pageId}/unpublish`
      : `/api/pages/${pageId}/publish`;

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Publish toggle failed");

      const updated = await res.json();

      setPages((prev) =>
        prev.map((p) => (p._id === pageId ? updated : p))
      );

      alert(currentStatus ? "Unpublished ✅" : "Published ✅");
    } catch (err) {
      alert("Toggle failed: " + err.message);
    }
  };

  // 🔹 Duplicate page
  const handleDuplicate = async (page) => {
    try {
      const res = await fetch(`/api/pages/${page._id}/duplicate`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Duplicate failed");

      const duplicated = await res.json();

      setPages((prev) => [duplicated, ...prev]);

      alert("Page Duplicated ✅");
    } catch (err) {
      alert("Duplicate failed: " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b14] text-white p-6">

      {/* 🔹 Header */}
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-purple-400">
          Dashboard
        </h1>

        <button
          onClick={() => navigate("/builder")}
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2 rounded-xl"
        >
          + Create New Page
        </button>
      </div>

      {/* 🔹 Content */}
      <div className="max-w-6xl mx-auto mt-10">

        {loading && (
          <p className="text-gray-400">Loading pages...</p>
        )}

        {error && (
          <p className="text-red-400">{error}</p>
        )}

        {!loading && !error && pages.length === 0 && (
          <p className="text-gray-400">No pages created yet.</p>
        )}

        {!loading && !error &&
          pages.map((entry) => (
            <div
              key={entry._id}
              className="bg-[#111122] p-6 rounded-xl border border-purple-500/20 mb-4"
            >
              <h2 className="text-xl font-bold">
                {entry.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {entry.description}
              </p>

              {/* 🔥 STATUS */}
              <p
                className={`mt-2 text-sm ${
                  entry.published
                    ? "text-green-400"
                    : "text-yellow-400"
                }`}
              >
                Status:{" "}
                {entry.published
                  ? "Published ✅"
                  : "Draft 📝"}
              </p>

              {/* 🔹 Buttons */}
              <div className="mt-4 flex flex-wrap gap-4">

                <button
                  onClick={() =>
                    navigate(`/builder?edit=${entry._id}`)
                  }
                  className="px-4 py-2 bg-blue-500 rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    entry.slug
                      ? navigate(`/p/${entry.slug}`)
                      : alert("No slug available")
                  }
                  className="px-4 py-2 bg-green-500 rounded-lg"
                >
                  View
                </button>

                <button
                  onClick={() =>
                    handlePublish(entry._id, entry.published)
                  }
                  className={`px-4 py-2 rounded-lg ${
                    entry.published
                      ? "bg-red-500"
                      : "bg-green-500"
                  }`}
                >
                  {entry.published
                    ? "Unpublish"
                    : "Publish"}
                </button>

                <button
                  onClick={() => handleDuplicate(entry)}
                  className="px-4 py-2 bg-yellow-500 text-black rounded-lg"
                >
                  Duplicate
                </button>

              </div>
            </div>
          ))}
      </div>
    </div>
  );
}