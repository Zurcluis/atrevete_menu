'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/bg-video.mp4" type="video/mp4" />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-12 p-4 animate-fade-in">
        {/* Logo */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 drop-shadow-2xl">
          <Image
            src="/logo_atrevete.png"
            alt="Atreve-te Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Enter Button */}
        <Link
          href="/select-table"
          className="group relative px-8 py-4 bg-[#D4A03A] hover:bg-[#b88a32] text-white rounded-full 
                     font-medium text-lg transition-all duration-300 transform hover:scale-105 
                     hover:shadow-[0_0_20px_rgba(212,160,58,0.5)] flex items-center gap-3"
        >
          <span>Entrar</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
