// components/Navbar.jsx
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-6 bg-gradient-to-r from-[#fff5ee] to-[#ffe4e1] shadow-sm">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-orange-400 rounded-lg"></div>
        <h1 className="text-2xl font-bold text-gray-900">Influtics</h1>
      </div>

      <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <li className="hover:text-pink-500 cursor-pointer">Home</li>
        <li className="hover:text-pink-500 cursor-pointer">About Me</li>
        <li className="hover:text-pink-500 cursor-pointer">Streaming Videos</li>
        <li className="hover:text-pink-500 cursor-pointer">Pages</li>
        <li className="hover:text-pink-500 cursor-pointer">Blog</li>
        <li className="hover:text-pink-500 cursor-pointer">Contact</li>
      </ul>

      <button className="px-5 py-2 rounded-full bg-gradient-to-r from-[#ff6fd8] to-[#ffc46b] text-white font-semibold shadow-md hover:opacity-90">
        + Follow Me
      </button>
    </nav>
  );
}
