'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useStore } from '@/store/store';
import { useCartStore } from '@/store/cart-store';
import { TableSelector } from '@/components/TableSelector';

export default function SelectTablePage() {
    const router = useRouter();
    const setTable = useStore((state) => state.setTable);
    const setCartTable = useCartStore((state) => state.setTable);

    const handleTableSelect = (code: string) => {
        const cleanCode = code.replace(/[^0-9]/g, '');
        const tableId = `mesa_${cleanCode}`;
        const tableNumber = parseInt(cleanCode);
        
        // Guardar no store principal
        setTable(tableId, `Mesa ${cleanCode}`, 1);
        
        // Guardar no cart-store (para enviar com o pedido)
        setCartTable(tableNumber, `Mesa ${cleanCode}`);
        
        router.push('/idioma');
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-5 relative overflow-hidden safe-area-top safe-area-bottom">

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
                            src="/menus/planta.png"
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
