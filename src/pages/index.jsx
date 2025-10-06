import Image from "next/image";
import Navbar from "../components/Navbar";
import PremiumVideos from "../components/PremiumVideos";
import Services from "../components/Services";
import LatestReels from "../components/LatestReels";


export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ff9a9e] via-[#fad0c4] to-[#fad0c4]">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20">
        {/* Left Text */}
        <div className="max-w-lg space-y-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            I'm <span className="text-pink-500">Linda Susan</span>
            <br />
            Beauty & Lifestyle <br />
            Influencer
          </h1>

          <div className="flex space-x-4 mt-6">
            <button className="px-6 py-3 bg-gradient-to-r from-[#ff6fd8] to-[#ffc46b] text-white font-semibold rounded-full shadow-lg hover:opacity-90">
              About Me
            </button>
            <button className="px-6 py-3 border-2 border-pink-400 text-pink-400 font-semibold rounded-full hover:bg-pink-50">
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative mt-10 md:mt-0">
          <Image
            src="/images/banner-2-img.png"
            alt="Influencer"
            width={400}
            height={500}
            className="rounded-lg z-10 relative"
          />
          <div className="absolute bottom-10 right-0 bg-white rounded-full px-5 py-2 shadow-md">
            <p className="text-pink-600 font-bold text-lg">74K</p>
            <p className="text-gray-600 text-sm -mt-1">Followers</p>
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <PremiumVideos />
      <Services />
      <LatestReels />
    </div>
  );
}
