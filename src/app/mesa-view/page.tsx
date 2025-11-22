'use client';

import { Suspense, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useStore } from '@/store/store';
import { Button } from '@/components/Button';

function MesaViewContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const dishId = searchParams.get('dishId');

    const { dishes, tables, selectedTableId, seatNumber, addToOrder } = useStore();

    const dish = dishes.find(d => d.id === dishId);
    const table = tables.find(t => t.id === selectedTableId);

    const [scale, setScale] = useState(1);

    if (!dish || !table || !seatNumber) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Dados inválidos para visualização.</p>
                <Button onClick={() => router.back()}>Voltar</Button>
            </div>
        );
    }

    // Calculate position based on seat number (1-4)
    const getPosition = (seat: number) => {
        switch (seat) {
            case 1: return { top: '60%', left: '25%' };
            case 2: return { top: '60%', left: '75%' };
            case 3: return { top: '45%', left: '25%' };
            case 4: return { top: '45%', left: '75%' };
            default: return { top: '50%', left: '50%' };
        }
    };

    const position = getPosition(seatNumber);

    const handleAdd = () => {
        if (selectedTableId) {
            addToOrder(selectedTableId, {
                nomePrato: dish.nome,
                pratoId: dish.id,
                quantidade: 1,
                precoUnitario: dish.precoBase,
                isPersonalizado: false
            });
            router.push('/menu');
        }
    };

    return (
        <div className="fixed inset-0 bg-black overflow-hidden">
            {/* Background Table Image */}
            <div className="absolute inset-0 z-0">
                <div className="w-full h-full bg-neutral-800 relative">
                    <div className="absolute inset-0 flex items-center justify-center text-white/10 text-4xl font-bold">
                        FOTO DA MESA
                    </div>
                </div>
            </div>

            {/* Dish Image Overlay */}
            <div
                className="absolute z-10 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                style={{
                    top: position.top,
                    left: position.left,
                    transform: `translate(-50%, -50%) scale(${scale})`
                }}
            >
                <div className="relative w-64 h-64 drop-shadow-2xl">
                    <div className="w-full h-full rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                        <span className="text-center text-sm p-2">{dish.nome}</span>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-50 flex flex-col gap-4 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex justify-center gap-4 mb-2">
                    <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="glass-btn-secondary w-10 h-10 flex items-center justify-center rounded-full">-</button>
                    <span className="text-white flex items-center">Zoom</span>
                    <button onClick={() => setScale(s => Math.min(2, s + 0.1))} className="glass-btn-secondary w-10 h-10 flex items-center justify-center rounded-full">+</button>
                </div>

                <div className="flex gap-4">
                    <Button variant="secondary" className="flex-1" onClick={() => router.back()}>
                        Fechar
                    </Button>
                    <Button variant="primary" className="flex-1" onClick={handleAdd}>
                        Adicionar à Mesa
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default function MesaViewPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Carregando...</div>}>
            <MesaViewContent />
        </Suspense>
    );
}
