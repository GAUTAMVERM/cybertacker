import { Search, Globe } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="w-full h-[64px] bg-white flex items-center justify-between  px-10">
      {/* Left: Logo / Brand Name */}
      <div className=" font-spacegrotesk text-xl font-bold text-[#008D97]">Cyber Security</div>

      {/* Right: Nav Links + Icons */}
      <div className="flex items-right gap-6">
        {/* Navigation Links */}
        <div className="flex gap-4 bg-[#f9f5f5] px-4 py-2 rounded-full">
          {['Platform', 'Services', 'About', 'Pricing'].map((item) => (
            <a
              key={item}
              href="#"
              className="text-black px-4 py-1 rounded-full hover:bg-green-500 hover:text-white transition"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 text-gray-500">
          <Search className="w-5 h-5 hover:text-green-500 cursor-pointer" />
          <Globe className="w-5 h-5 hover:text-green-500 cursor-pointer" />
        </div>
      </div>
    </nav>
  );
}
