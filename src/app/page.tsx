'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/store';

export default function Home() {
  const router = useRouter();
  const { selectedTableId } = useStore();

  useEffect(() => {
    if (!selectedTableId) {
      router.push('/select-table');
    } else {
      router.push('/menu');
    }
  }, [selectedTableId, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse text-[var(--atreve-primary)]">
        Carregando...
      </div>
    </div>
  );
}
