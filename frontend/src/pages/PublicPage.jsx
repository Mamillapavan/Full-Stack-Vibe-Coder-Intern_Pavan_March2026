import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Features from "../components/Features";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import { themes } from "../themes";

export default function PublicPage() {
  const { slug } = useParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const res = await fetch(`/api/public/pages/${slug}`);

        const json = await res.json(); // ✅ only once

        if (!res.ok) {
          throw new Error(json.error || "Page not found");
        }

        setData(json);

        // 🔥 Fire & forget (don't block UI)
        fetch(`/api/public/pages/${slug}/view`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug }),
        }).catch(() => {});

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [slug]);

  // 🔹 Loading UI
  if (loading) {
    return (
      <h1 className="text-center mt-10 text-white">
        Loading...
      </h1>
    );
  }

  // 🔹 Error UI
  if (error) {
    return (
      <h1 className="text-center mt-10 text-red-400">
        {error}
      </h1>
    );
  }

  // 🔹 No data
  if (!data) {
    return (
      <h1 className="text-center mt-10 text-gray-400">
        No Page Found
      </h1>
    );
  }

  const theme = themes[data.theme] || themes.darkNeon;

  return (
    <div className={`${theme.bg} ${theme.text}`}>

      {/* 🔹 HERO */}
      <div className="min-h-screen flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold">
          {data.title}
        </h1>

        <p className="mt-4 text-gray-400 text-lg max-w-xl">
          {data.description}
        </p>

        {data.buttonLink && (
          <a href={data.buttonLink} target="_blank" rel="noreferrer">
            <button
              className={`mt-6 px-6 py-3 rounded-xl bg-gradient-to-r ${theme.primary} hover:scale-105 transition`}
            >
              {data.buttonText || "Explore"}
            </button>
          </a>
        )}
      </div>

      {/* 🔹 FEATURES */}
      {data.features?.length > 0 && (
        <Features features={data.features} />
      )}

      {/* 🔹 GALLERY */}
      {data.gallery?.length > 0 && (
        <Gallery images={data.gallery} />
      )}

      {/* 🔹 CONTACT */}
      <Contact pageSlug={slug} />

      {/* 🔹 FOOTER */}
      <p className="text-center text-sm opacity-50 py-10">
        Powered by VibeKit 🚀
      </p>

    </div>
  );
}