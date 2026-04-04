export default function Features({ features }) {
  // ✅ Fallback if empty or not provided
  const builtIn =
    features && features.length > 0
      ? features
      : [
          { title: "Fast", desc: "Lightning fast pages" },
          { title: "Responsive", desc: "Works on all devices" },
          { title: "Modern", desc: "Clean UI design" },
        ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 py-16">
      {builtIn.map((f, index) => (
        <div
          key={f.title + index} // ✅ better key
          className="p-6 bg-[#111122] rounded-xl hover:scale-105 transition"
        >
          <h2 className="text-xl font-bold">{f.title}</h2>
          <p className="text-gray-400 mt-2">{f.desc}</p>
        </div>
      ))}
    </div>
  );
}