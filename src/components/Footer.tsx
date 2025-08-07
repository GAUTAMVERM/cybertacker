// components/Footer.tsx
import { Linkedin, Instagram, X } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-green-600 text-white py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* LEFT: Logo + Text */}
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* Logo */}
          <img src="/logo-seo.png" alt="Logo" className="h-12" />

          {/* Text */}
          <div className="text-center md:text-left text-sm space-y-1">
            <p className="font-semibold">All Rights Reserved.</p>
            <p>
              <a href="#" className="hover:underline">Privacy Notice</a> ·{' '}
              <a href="#" className="hover:underline">Terms of Use</a>
            </p>
          </div>
        </div>

        {/* RIGHT: Social Icons */}
        <div className="flex gap-4 text-white">
          <a href="#"><Linkedin className="hover:text-gray-300" /></a>
          <a href="#"><Instagram className="hover:text-gray-300" /></a>
          <a href="#"><X className="hover:text-gray-300" /></a>
        </div>

      </div>
    </footer>
  );
}
