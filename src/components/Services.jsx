// components/Services.jsx
import { useState } from "react";
import Image from "next/image";

const tabs = [
  "Brand Collaborations",
  "Empowering Creators",
  "Content Planner",
  "Relevant Content",
  "Social Media Management",
];

export default function Services() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <section className="bg-pink-50 py-20 px-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold">What Will I Give You?</h2>
        <button className="px-4 py-2 bg-gradient-to-r from-[#ff6fd8] to-[#ffc46b] text-white rounded-md font-medium">
          View All Services
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        <div className="space-y-4 w-full md:w-1/3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`block w-full text-left px-4 py-3 rounded-lg font-semibold ${
                activeTab === tab
                  ? "bg-gradient-to-r from-[#ff6fd8] to-[#ffc46b] text-white"
                  : "bg-white text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex-1 bg-white p-6 rounded-xl shadow-md flex gap-6 items-start">
          <Image
            src="/images/logo/.svg"
            width={200}
            height={200}
            className="rounded-lg"
            alt="Services"
          />
          <div>
            <h3 className="text-xl font-bold mb-2">Strategy Development</h3>
            <p className="text-sm text-gray-600 mb-4">
              consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec
              pharetra nunc...
            </p>
            <ul className="text-sm list-disc pl-4 space-y-1 text-gray-700">
              <li>Unlimited influencer search</li>
              <li>Direct messages with freelancers</li>
              <li>Campaign monitoring & tracking</li>
              <li>Goal setting and reporting</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
