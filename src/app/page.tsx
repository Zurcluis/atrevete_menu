'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push('/select-table');
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-full border-4 border-[#D4A03A]/20 border-t-[#D4A03A] animate-spin mx-auto" />
        <p className="text-white/50 font-medium animate-pulse">A carregar...</p>
      </div>
    </div>
  );
}
