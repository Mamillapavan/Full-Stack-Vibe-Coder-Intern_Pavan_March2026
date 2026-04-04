import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function PublicPage() {
  const { slug } = useParams();
  const data = JSON.parse(localStorage.getItem("pageData"));

  // ✅ FIX: useEffect must be INSIDE component
  useEffect(() => {
    let views = localStorage.getItem("views") || 0;
    views++;
    localStorage.setItem("views", views);
  }, []);

  // ❌ No data
  if (!data) {
    return <h1 className="text-center mt-10">No Page Found</h1>;
  }

  // ❌ Slug mismatch
  if (data.slug !== slug) {
    return <h1 className="text-center mt-10 text-red-500">Page Not Found</h1>;
  }

  // 🔹 Themes
  const themes = {
    dark: "bg-[#0b0b14] text-white",
    light: "bg-white text-black",
    pastel: "bg-pink-100 text-gray-800",
    neon: "bg-black text-pink-400",
    glass: "bg-white/10 backdrop-blur text-white",
    gradient: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
  };

  return (
    <div className={`min-h-screen flex flex-col items-center text-center px-4 ${themes[data.theme]}`}>

      {/* HERO */}
      <div className="mt-20">
        <h1 className="text-4xl md:text-6xl font-bold">
          {data.title}
        </h1>

        {/* ✅ VIEW COUNT */}
        <p className="text-sm mt-2 opacity-60">
          👁 Views: {localStorage.getItem("views") || 0}
        </p>

        <p className="mt-4 text-lg opacity-80 max-w-xl">
          {data.description}
        </p>

        <a href={data.buttonLink} target="_blank" rel="noreferrer">
          <button className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition">
            {data.buttonText}
          </button>
        </a>
      </div>

      {/* FEATURES */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="p-6 bg-white/10 rounded-xl">
          <h3 className="font-bold">Fast</h3>
          <p className="text-sm opacity-70">Lightning speed pages</p>
        </div>

        <div className="p-6 bg-white/10 rounded-xl">
          <h3 className="font-bold">Responsive</h3>
          <p className="text-sm opacity-70">Mobile + Tablet ready</p>
        </div>

        <div className="p-6 bg-white/10 rounded-xl">
          <h3 className="font-bold">Modern</h3>
          <p className="text-sm opacity-70">Clean UI design</p>
        </div>
      </div>

      {/* FOOTER */}
      <p className="mt-20 text-sm opacity-50">
        Powered by VibeKit 🚀
      </p>

    </div>
  );
}