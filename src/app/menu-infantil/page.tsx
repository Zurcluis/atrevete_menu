'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/store';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import clsx from 'clsx';

const BEBIDAS_BASE = [
    { id: 'leite_achoc', nome: 'Leite Achocolatado' },
    { id: 'sumo_laranja', nome: 'Sumo de Laranja Natural' },
    { id: 'copo_leite', nome: 'Copo de Leite' },
];

const PAES = [
    { id: 'pao_chapata', nome: 'Chapata' },
    { id: 'pao_cereais', nome: 'Cereais' },
    { id: 'pao_centeio', nome: 'Centeio com Amêndoa' },
    { id: 'pao_noz', nome: 'Noz' },
    { id: 'pao_beterraba', nome: 'Beterraba' },
];

export default function MenuInfantilPage() {
    const router = useRouter();
    const { ingredients, addToOrder, selectedTableId } = useStore();

    const [currentStep, setCurrentStep] = useState(1);
    const [bebidaBase, setBebidaBase] = useState<string | null>(null);
    const [pao, setPao] = useState<string | null>(null);
    const [topping, setTopping] = useState<string | null>(null);

    const toppings = ingredients.filter(i => i.tipo === 'topping' && i.id.startsWith('topping_'));

    const handleNext = () => {
        if (currentStep < 3) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        } else {
            router.back();
        }
    };

    const handleFinish = () => {
        if (!selectedTableId || !bebidaBase || !pao || !topping) return;

        const bebidaNome = BEBIDAS_BASE.find(b => b.id === bebidaBase)?.nome || '';
        const paoNome = PAES.find(p => p.id === pao)?.nome || '';
        const toppingNome = toppings.find(t => t.id === topping)?.nome || '';

        const descricao = `${bebidaNome} + Torrada (${paoNome}) + Ovos mexidos + Mini panqueca com ${toppingNome}`;

        addToOrder(selectedTableId, {
            nomePrato: 'Menu Infantil',
            quantidade: 1,
            precoUnitario: 7.0,
            isPersonalizado: true,
            notas: descricao,
            pratoId: 'menu_infantil'
        });

        router.push('/cart');
    };

    const canProceed = () => {
        if (currentStep === 1) return bebidaBase !== null;
        if (currentStep === 2) return pao !== null;
        if (currentStep === 3) return topping !== null;
        return false;
    };

    return (
        <div className="min-h-screen pb-32 pt-6 px-4">
            <div className="flex items-center justify-between mb-6">
                <button onClick={handleBack} className="text-[var(--atreve-text-muted)]">← Voltar</button>
                <h1 className="text-xl font-bold text-gradient">Menu Infantil</h1>
                <div className="w-8" />
            </div>

            {/* Progress */}
            <div className="flex gap-1 mb-8">
                {[1, 2, 3].map((step) => (
                    <div
                        key={step}
                        className={clsx(
                            'h-1 flex-1 rounded-full transition-colors',
                            step <= currentStep ? 'bg-[var(--atreve-primary)]' : 'bg-[rgba(255,255,255,0.1)]'
                        )}
                    />
                ))}
            </div>

            {/* Step 1: Bebida Base */}
            {currentStep === 1 && (
                <div className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">Escolhe a bebida</h2>

                    <div className="flex flex-col gap-3">
                        {BEBIDAS_BASE.map((beb) => (
                            <button
                                key={beb.id}
                                onClick={() => setBebidaBase(beb.id)}
                                className={clsx(
                                    'p-4 rounded-xl border text-left transition-all',
                                    bebidaBase === beb.id
                                        ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)]'
                                        : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)]'
                                )}
                            >
                                {beb.nome}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Step 2: Tipo de Pão */}
            {currentStep === 2 && (
                <div className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">Escolhe o tipo de pão</h2>

                    <div className="grid grid-cols-2 gap-3">
                        {PAES.map((p) => (
                            <button
                                key={p.id}
                                onClick={() => setPao(p.id)}
                                className={clsx(
                                    'p-4 rounded-xl border text-left transition-all',
                                    pao === p.id
                                        ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)]'
                                        : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)]'
                                )}
                            >
                                {p.nome}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Step 3: Topping da Panqueca */}
            {currentStep === 3 && (
                <div className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">Escolhe o topping da mini panqueca</h2>

                    <div className="grid grid-cols-2 gap-3">
                        {toppings.map((top) => (
                            <button
                                key={top.id}
                                onClick={() => setTopping(top.id)}
                                className={clsx(
                                    'p-3 rounded-xl border text-sm transition-all',
                                    topping === top.id
                                        ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)]'
                                        : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)]'
                                )}
                            >
                                {top.nome}
                            </button>
                        ))}
                    </div>

                    <Card className="mt-6">
                        <h3 className="text-lg font-bold mb-2">Resumo</h3>
                        <div className="text-sm text-[var(--atreve-text-muted)] space-y-1">
                            <div>• {BEBIDAS_BASE.find(b => b.id === bebidaBase)?.nome}</div>
                            <div>• Torrada ({PAES.find(p => p.id === pao)?.nome})</div>
                            <div>• Ovos mexidos</div>
                            <div>• Mini panqueca com {toppings.find(t => t.id === topping)?.nome}</div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-[var(--glass-border)] flex justify-between">
                            <span className="font-bold">Total</span>
                            <span className="text-[var(--atreve-primary)] font-bold text-xl">€7.00</span>
                        </div>
                    </Card>
                </div>
            )}

            {/* Bottom Actions */}
            <div className="fixed bottom-0 left-0 right-0 p-4 glass-panel rounded-t-3xl z-50">
                {currentStep < 3 ? (
                    <Button
                        fullWidth
                        onClick={handleNext}
                        disabled={!canProceed()}
                        className={!canProceed() ? 'opacity-50 cursor-not-allowed' : ''}
                    >
                        Próximo Passo
                    </Button>
                ) : (
                    <Button
                        fullWidth
                        onClick={handleFinish}
                        disabled={!topping}
                        className={!topping ? 'opacity-50 cursor-not-allowed' : ''}
                    >
                        Adicionar à Mesa (€7.00)
                    </Button>
                )}
            </div>
        </div>
    );
}
