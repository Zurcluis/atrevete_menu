'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useStore } from '@/store/store';
import { TableSelector } from '@/components/TableSelector';

export default function SelectTablePage() {
    const router = useRouter();
    const setTable = useStore((state) => state.setTable);

    const handleTableSelect = (code: string) => {
        // Normalize input: if user enters "1", treat as "MESA 1" or just "1"
        // Construct ID consistently. MOCK_TABLES uses "mesa_1".
        // If code is just a number, use it.
        const cleanCode = code.replace(/[^0-9]/g, '');
        const tableId = `mesa_${cleanCode}`;

        // We pass 1 as default seat since it's no longer selected
        setTable(tableId, `MESA ${cleanCode}`, 1);

        // Navigate to language selection (correct flow: table -> language -> categories)
        router.push('/idioma');
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-[var(--atreve-primary)] rounded-full blur-[120px] opacity-20 pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-[var(--atreve-neon)] rounded-full blur-[120px] opacity-10 pointer-events-none" />

            <div className="z-10 w-full max-w-2xl flex flex-col gap-8">
                <div className="flex flex-col items-center">
                    <div className="relative w-full h-auto mb-4">
                        <Image
                            src="/logo_atrevete.png"
                            alt="Atreve-te...! Restro-Brunch"
                            width={672}
                            height={260}
                            priority
                            className="w-full h-auto"
                        />
                    </div>

                    {/* Floor Plan */}
                    <div className="w-full relative bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] rounded-xl p-2 overflow-hidden">
                        <Image
                            src="/menus/planta-numerada.png"
                            alt="Planta do Restaurante"
                            width={800}
                            height={600}
                            className="w-full h-auto object-contain rounded-lg"
                        />
                    </div>
                </div>

                <TableSelector onSubmit={handleTableSelect} />
            </div>
        </div>
    );
}
