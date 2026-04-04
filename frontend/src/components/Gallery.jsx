export default function Gallery({ images }) {
  // ✅ Fallback if no images
  const builtIn =
    images && images.length > 0
      ? images
      : [
          "https://picsum.photos/300",
          "https://picsum.photos/301",
          "https://picsum.photos/302",
        ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6 py-16">
      {builtIn.map((img, index) => (
        <div key={img + index} className="overflow-hidden rounded-xl">
          <img
            src={img}
            alt={`gallery-${index}`} // ✅ unique alt
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
        </div>
      ))}
    </div>
  );
}