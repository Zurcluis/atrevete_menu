'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useStore } from '@/store/store';
import { TableSelector } from '@/components/TableSelector';

export default function SelectTablePage() {
    const router = useRouter();
    const setTable = useStore((state) => state.setTable);

    const handleTableSelect = (code: string) => {
        const cleanCode = code.replace(/[^0-9]/g, '');
        const tableId = `mesa_${cleanCode}`;
        setTable(tableId, `Mesa ${cleanCode}`, 1);
        router.push('/idioma');
    };

    return (
        <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center p-5 relative overflow-hidden safe-area-top safe-area-bottom">
            {/* Background Glow Effects */}
            <div className="absolute top-[-30%] left-[-20%] w-[80%] h-[80%] bg-[#D4A03A] rounded-full blur-[150px] opacity-10 pointer-events-none" />
            <div className="absolute bottom-[-30%] right-[-20%] w-[70%] h-[70%] bg-[#C87533] rounded-full blur-[150px] opacity-8 pointer-events-none" />

            <div className="z-10 w-full max-w-lg flex flex-col gap-8 animate-fade-in-up">
                {/* Logo */}
                <div className="flex flex-col items-center">
                    <div className="relative w-full max-w-md mb-6">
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
                    <div className="w-full relative glass-card p-3 overflow-hidden">
                        <Image
                            src="/menus/planta-numerada.png"
                            alt="Planta do Restaurante"
                            width={800}
                            height={600}
                            priority
                            className="w-full h-auto object-contain rounded-xl"
                        />
                    </div>
                </div>

                {/* Table Selector */}
                <TableSelector onSubmit={handleTableSelect} />
            </div>
        </div>
    );
}
