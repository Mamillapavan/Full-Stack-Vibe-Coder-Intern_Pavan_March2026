import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { themes } from "../themes";

export default function Builder() {
  const [title, setTitle] = useState("My Website");
  const [description, setDescription] = useState("This is my awesome page");
  const [buttonText, setButtonText] = useState("Get Started");
  const [buttonLink, setButtonLink] = useState("#");
  const [theme, setTheme] = useState("dark");
  const [view, setView] = useState("desktop");
  const [published, setPublished] = useState(false);

  const [features, setFeatures] = useState([
    { title: "Fast", desc: "Lightning fast pages" },
    { title: "Responsive", desc: "Works on all devices" },
    { title: "Modern", desc: "Clean UI design" },
  ]);

  const [gallery, setGallery] = useState([
    "https://picsum.photos/seed/1/600/400",
    "https://picsum.photos/seed/2/600/400",
    "https://picsum.photos/seed/3/600/400",
  ]);

  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  // ✅ LOAD DATA
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const editId = urlParams.get("edit");

    if (editId) {
      setEditingId(editId);

      fetch(`/api/pages/${editId}`, { credentials: "include" })
        .then(res => res.json())
        .then(data => {
          setTitle(data.title || "My Website");
          setDescription(data.description || "");
          setButtonText(data.buttonText || "Get Started");
          setButtonLink(data.buttonLink || "#");
          setTheme(data.theme || "dark");
          setPublished(data.published || false);
          setFeatures(data.features || []);
          setGallery(data.gallery || []);
        })
        .catch(() => alert("Failed to load page"));
    }
  }, []);

  // ✅ SAVE TO LOCAL
  useEffect(() => {
    const slug = title.toLowerCase().replace(/\s+/g, "-");

    localStorage.setItem(
      "pageData",
      JSON.stringify({
        title,
        description,
        buttonText,
        buttonLink,
        theme,
        slug,
      })
    );
  }, [title, description, buttonText, buttonLink, theme]);

  const themeData = themes[theme] || themes.dark;

  return (
    <div className={`min-h-screen ${themeData.bg} ${themeData.text} p-6`}>

      {/* HEADER */}
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">Page Builder</h1>

        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="px-3 py-2 rounded text-black"
        >
          {Object.keys(themes).map(key => (
            <option key={key} value={key}>
              {themes[key].name}
            </option>
          ))}
        </select>
      </div>

      {/* VIEW TOGGLE */}
      <div className="flex justify-center gap-3 mt-4">
        <button onClick={() => setView("mobile")} className="px-3 py-1 bg-gray-300 text-black rounded">Mobile</button>
        <button onClick={() => setView("tablet")} className="px-3 py-1 bg-gray-300 text-black rounded">Tablet</button>
        <button onClick={() => setView("desktop")} className="px-3 py-1 bg-gray-300 text-black rounded">Desktop</button>
      </div>

      {/* MAIN GRID */}
      <div className="grid md:grid-cols-2 gap-8 mt-8 max-w-6xl mx-auto">

        {/* LEFT PANEL */}
        <div className="bg-white text-black p-6 rounded-xl">
          <input className="w-full p-2 mb-3 border" value={title} onChange={e => setTitle(e.target.value)} />
          <input className="w-full p-2 mb-3 border" value={description} onChange={e => setDescription(e.target.value)} />
          <input className="w-full p-2 mb-3 border" value={buttonText} onChange={e => setButtonText(e.target.value)} />
          <input className="w-full p-2 mb-3 border" value={buttonLink} onChange={e => setButtonLink(e.target.value)} />

          <label className="flex items-center">
            <input type="checkbox" checked={published} onChange={e => setPublished(e.target.checked)} />
            <span className="ml-2">Publish</span>
          </label>
        </div>

        {/* RIGHT PREVIEW */}
        <div className={`border p-6 rounded-xl text-center ${
          view === "mobile" ? "max-w-sm" :
          view === "tablet" ? "max-w-2xl" : "w-full"
        }`}>

          <h1 className="text-4xl font-bold">{title}</h1>
          <p className="mt-4">{description}</p>

          {/* FEATURES */}
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {features.map((f, i) => (
              <div key={i} className="bg-[#111122] p-4 rounded">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>

          {/* GALLERY */}
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {gallery.map((img, i) => (
              <img key={i} src={img} className="rounded" />
            ))}
          </div>

          {/* SUCCESS */}
          {published && (
            <p className="text-green-400 mt-4">✅ Published</p>
          )}

          {/* BUTTON */}
          <button
            onClick={async () => {
              const slug = title.toLowerCase().replace(/\s+/g, "-");

              const payload = {
                title,
                description,
                buttonText,
                buttonLink,
                theme,
                slug,
                published,
                features,
                gallery,
              };

              const res = await fetch("/api/pages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
              });

              if (!res.ok) {
                alert("Error saving page ❌");
                return;
              }

              alert("Page saved successfully ✅");

              if (published) {
                setTimeout(() => {
                  window.location.href = `/p/${slug}`;
                }, 1000);
              }
            }}
            className="mt-6 px-6 py-3 bg-green-500 rounded"
          >
            🚀 Save / Publish
          </button>

        </div>
      </div>
    </div>
  );
}