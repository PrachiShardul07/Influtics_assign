// components/PremiumVideos.jsx
export default function PremiumVideos() {
  const videos = [
  { id: 1, img: "/images/video-3.jpg" },
  { id: 2, img: "/images/video-3.jpg" },
  { id: 3, img: "/images/video-3.jpg" },
  { id: 4, img: "/images/video-3.jpg" },
  { id: 5, img: "/images/video-3.jpg" },
];

  return (
    <section className="py-20 px-8 bg-white">
      {/* Section Header */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">
          My Latest Premium Videos
        </h2>
        <button className="px-4 py-2 border border-red-400 text-red-500 font-medium rounded-full hover:bg-red-50">
          🔥 View All Videos
        </button>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div
            key={video.id}
            className="relative rounded-xl overflow-hidden shadow-lg"
          >
            {/* Replace Image with actual video */}
            <video
              src={video.src}
              autoPlay
              loop
              muted
              playsInline
              className="w-full rounded-xl shadow-lg"
            ></video>

            {/* Overlay Icons */}
            <div className="absolute top-4 left-4 bg-white/80 rounded-full p-2">
              ▶️
            </div>
            <div className="absolute top-4 right-4 bg-white rounded-full p-2">
              👑
            </div>
            <div className="absolute bottom-4 left-4 bg-white rounded-full px-3 py-1 text-sm text-red-500 font-semibold">
              {video.price}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
