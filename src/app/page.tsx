'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to table selection (first step in the flow)
    router.push('/select-table');
  }, [router]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="animate-pulse text-[#FF6B2C] text-lg">
        Carregando...
      </div>
    </div>
  );
}
