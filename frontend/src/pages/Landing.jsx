import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0b0b14] text-white min-h-screen">

      {/* 🔹 Navbar */}
      <div className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-bold text-purple-400 cursor-pointer"
        >
          VibeKit
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/login")}
            className="bg-white text-black px-4 py-2 rounded-xl hover:scale-105 transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/app")}
            className="border border-purple-500 px-4 py-2 rounded-xl hover:bg-purple-500 transition"
          >
            Dashboard
          </button>
        </div>
      </div>

      {/* 🔹 Hero Section */}
      <div className="text-center mt-16 px-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Build Your Mini Website
        </h1>

        <p className="mt-4 text-gray-400 text-lg">
          Generate theme, create site, and publish instantly 🚀
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <button
            onClick={() => navigate("/builder")}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition shadow-lg"
          >
            🚀 Create Your Page
          </button>

          <button
            onClick={() => navigate("/app")}
            className="px-6 py-3 rounded-xl border border-purple-500 hover:bg-purple-500 transition"
          >
            View Dashboard
          </button>
        </div>
      </div>

      {/* 🔹 Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-20 max-w-6xl mx-auto px-4">

        <div className="p-6 rounded-2xl bg-[#111122] border border-purple-500/20 hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-purple-300">🎨 Themes</h2>
          <p className="text-gray-400 mt-2">
            Choose modern design vibes instantly.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#111122] border border-pink-500/20 hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-pink-300">⚡ Fast Build</h2>
          <p className="text-gray-400 mt-2">
            Create pages with live preview.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#111122] border border-blue-500/20 hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-blue-300">🌍 Publish</h2>
          <p className="text-gray-400 mt-2">
            Share with public URL instantly.
          </p>
        </div>

      </div>

      {/* 🔹 Footer */}
      <div className="text-center mt-20 pb-10 text-gray-500 text-sm">
        Built with ❤️ using VibeKit
      </div>

    </div>
  );
}