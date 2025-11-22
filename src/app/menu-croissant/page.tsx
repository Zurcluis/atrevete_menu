'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/store';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import clsx from 'clsx';

const BEBIDAS_QUENTES = [
    { id: 'bebida_cafe', nome: 'Café' },
    { id: 'bebida_abatanado', nome: 'Abatanado' },
    { id: 'bebida_cha', nome: 'Chá' },
    { id: 'bebida_cevada', nome: 'Cevada' },
    { id: 'bebida_leite_choc', nome: 'Leite com Chocolate' },
    { id: 'bebida_meia_leite', nome: 'Meia de Leite' },
    { id: 'bebida_galao', nome: 'Galão' },
];

export default function MenuCroissantPage() {
    const router = useRouter();
    const { addToOrder, selectedTableId } = useStore();

    const [bebidaQuente, setBebidaQuente] = useState<string | null>(null);

    const handleFinish = () => {
        if (!selectedTableId || !bebidaQuente) return;

        const bebidaNome = BEBIDAS_QUENTES.find(b => b.id === bebidaQuente)?.nome || '';
        const descricao = `Sumo de laranja + Croissant folhado com bacon, queijo e ovos + Iogurte com muesli + ${bebidaNome}`;

        addToOrder(selectedTableId, {
            nomePrato: 'Menu Croissant',
            quantidade: 1,
            precoUnitario: 11.0,
            isPersonalizado: true,
            notas: descricao,
            pratoId: 'menu_croissant'
        });

        router.push('/cart');
    };

    return (
        <div className="min-h-screen pb-32 pt-6 px-4">
            <div className="flex items-center justify-between mb-6">
                <button onClick={() => router.back()} className="text-[var(--atreve-text-muted)]">← Voltar</button>
                <h1 className="text-xl font-bold text-gradient">Menu Croissant</h1>
                <div className="w-8" />
            </div>

            {/* Fixed Items */}
            <Card className="mb-6">
                <h3 className="text-lg font-bold mb-3">Incluído no menu</h3>
                <div className="text-sm text-[var(--atreve-text-muted)] space-y-2">
                    <div className="flex items-start gap-2">
                        <span className="text-[var(--atreve-primary)]">✓</span>
                        <span>Sumo de laranja natural</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <span className="text-[var(--atreve-primary)]">✓</span>
                        <span>Croissant folhado com bacon, queijo e ovos mexidos</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <span className="text-[var(--atreve-primary)]">✓</span>
                        <span>Iogurte com muesli, mel e bagas de goji</span>
                    </div>
                </div>
            </Card>

            {/* Bebida Selection */}
            <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">Escolhe a bebida quente</h2>

                <div className="grid grid-cols-2 gap-3">
                    {BEBIDAS_QUENTES.map((beb) => (
                        <button
                            key={beb.id}
                            onClick={() => setBebidaQuente(beb.id)}
                            className={clsx(
                                'p-4 rounded-xl border text-left transition-all',
                                bebidaQuente === beb.id
                                    ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)] text-[var(--atreve-text-main)]'
                                    : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)] text-[var(--atreve-text-muted)]'
                            )}
                        >
                            {beb.nome}
                        </button>
                    ))}
                </div>

                <Card className="mt-6">
                    <div className="flex justify-between items-center">
                        <span className="font-bold">Total</span>
                        <span className="text-[var(--atreve-primary)] font-bold text-2xl">€11.00</span>
                    </div>
                </Card>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 p-4 glass-panel rounded-t-3xl z-50">
                <Button
                    fullWidth
                    onClick={handleFinish}
                    disabled={!bebidaQuente}
                    className={!bebidaQuente ? 'opacity-50 cursor-not-allowed' : ''}
                >
                    Adicionar à Mesa (€11.00)
                </Button>
            </div>
        </div>
    );
}
