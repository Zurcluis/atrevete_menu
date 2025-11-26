'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/store';
import { MetodoPagamento } from '@/types';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import clsx from 'clsx';

const PAYMENT_METHODS: { id: MetodoPagamento; label: string; icon: string }[] = [
    { id: 'mbway', label: 'MBWay', icon: '📱' },
    { id: 'numerario', label: 'Numerário (Dinheiro)', icon: '💵' },
    { id: 'cartao', label: 'Cartão', icon: '💳' },
];

export default function PaymentPage() {
    const router = useRouter();
    const { selectedTableId, getCurrentOrder, sendOrder } = useStore();
    const [selectedMethod, setSelectedMethod] = useState<MetodoPagamento | null>(null);

    const currentOrder = getCurrentOrder();

    if (!currentOrder || !selectedTableId) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <p className="text-[var(--atreve-text-muted)]">Nenhum pedido encontrado</p>
            </div>
        );
    }

    const handleConfirm = () => {
        if (!selectedMethod) return;

        // Update order with payment method (you'll need to add this to store)
        sendOrder(selectedTableId);

        alert(`Pedido confirmado com pagamento via ${PAYMENT_METHODS.find(m => m.id === selectedMethod)?.label}!`);
        router.push('/menu');
    };

    return (
        <div className="min-h-screen pb-32 pt-6 px-4">
            <div className="flex items-center justify-between mb-6">
                <button onClick={() => router.back()} className="text-[var(--atreve-text-muted)]">← Voltar</button>
                <h1 className="text-xl font-bold text-gradient">Pagamento</h1>
                <div className="w-8" />
            </div>

            <div className="flex flex-col gap-6">
                <Card>
                    <div className="flex justify-between items-center">
                        <span className="text-[var(--atreve-text-muted)]">Total a Pagar</span>
                        <span className="text-2xl font-bold text-[var(--atreve-primary)]">
                            €{currentOrder.total.toFixed(2)}
                        </span>
                    </div>
                </Card>

                <div>
                    <h2 className="text-lg font-bold text-[var(--atreve-text-main)] mb-4">Escolhe o método de pagamento</h2>

                    <div className="flex flex-col gap-3">
                        {PAYMENT_METHODS.map((method) => (
                            <button
                                key={method.id}
                                onClick={() => setSelectedMethod(method.id)}
                                className={clsx(
                                    'p-5 rounded-xl border text-left transition-all flex items-center gap-4',
                                    selectedMethod === method.id
                                        ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)] text-[var(--atreve-text-main)]'
                                        : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)] text-[var(--atreve-text-muted)]'
                                )}
                            >
                                <span className="text-4xl">{method.icon}</span>
                                <span className="font-semibold text-lg">{method.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 p-4 glass-panel rounded-t-3xl z-50">
                <Button
                    fullWidth
                    onClick={handleConfirm}
                    disabled={!selectedMethod}
                    className={!selectedMethod ? 'opacity-50 cursor-not-allowed' : ''}
                >
                    Confirmar Pedido (€{currentOrder.total.toFixed(2)})
                </Button>
            </div>
        </div>
    );
}
