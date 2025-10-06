// components/LatestReels.jsx
import Image from "next/image";

const reels = [
    {
      id: 1,
      src: "/images/video-1.mp4",
      price: "₹499",
    },
    {
      id: 2,
      src: "/images/video-2.mp4",
      price: "₹699",
    },
    {
      id: 3,
      src: "/images/video-3.mp4",
      price: "₹899",
    },
  ];
export default function LatestReels() {
  return (
    <section className="py-20 px-8 bg-white">
      <h2 className="text-3xl font-bold mb-10 text-center">Latest Video Reels</h2>
      <div className="flex space-x-6 overflow-x-auto pb-4">
        {reels.map((reel) => (
          <div key={reel.id} className="relative min-w-[250px] rounded-xl overflow-hidden shadow-lg">
            <Image
              src={reel.img}
              width={250}
              height={350}
              className="object-cover"
              alt="Reel"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/80 rounded-full p-3">▶️</div>
            </div>
            <div className="absolute bottom-3 left-3 bg-white px-3 py-1 rounded-full text-sm text-blue-600 font-semibold shadow">
              📘 Facebook Reel
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
