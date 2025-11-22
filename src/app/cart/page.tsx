'use client';

import { useRouter } from 'next/navigation';
import { useStore } from '@/store/store';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export default function CartPage() {
    const router = useRouter();
    const {
        selectedTableId,
        getCurrentOrder,
        clearOrder
    } = useStore();

    const currentOrder = getCurrentOrder();
    const hasItems = currentOrder && currentOrder.itens.length > 0;

    const handleGoToPayment = () => {
        if (selectedTableId) {
            router.push('/payment');
        }
    };

    const handleClearOrder = () => {
        if (selectedTableId && confirm('Tens a certeza que queres limpar o pedido?')) {
            clearOrder(selectedTableId);
            router.push('/menu');
        }
    };

    if (!currentOrder || !hasItems) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
                <h2 className="text-2xl font-bold text-[var(--atreve-text-muted)] mb-4">O teu pedido está vazio</h2>
                <Button onClick={() => router.push('/menu')}>Voltar ao Menu</Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-40 pt-6 px-4">
            <div className="flex items-center justify-between mb-6">
                <button onClick={() => router.back()} className="text-[var(--atreve-text-muted)]">← Voltar</button>
                <h1 className="text-xl font-bold text-gradient">Pedido da Mesa</h1>
                <div className="w-8" />
            </div>

            <div className="flex flex-col gap-4">
                {currentOrder.itens.map((item, idx) => (
                    <Card key={idx} className="flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="bg-[var(--atreve-primary)] text-black text-xs font-bold px-2 py-0.5 rounded-full">
                                    {item.quantidade}x
                                </span>
                                <h3 className="font-bold text-[var(--atreve-text-main)]">{item.nomePrato}</h3>
                            </div>

                            {item.isPersonalizado && item.ingredientesExtras && (
                                <div className="mt-1 pl-8 text-xs text-[var(--atreve-text-muted)]">
                                    {item.ingredientesExtras.map(ing => (
                                        <div key={ing.id}>+ {ing.nome}</div>
                                    ))}
                                </div>
                            )}

                            {item.notas && (
                                <div className="mt-1 text-xs text-[var(--atreve-text-muted)]">
                                    {item.notas}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col items-end gap-2">
                            <span className="font-bold text-[var(--atreve-text-main)]">
                                €{(item.precoUnitario * item.quantidade).toFixed(2)}
                            </span>

                            {/* Edit Button for Menu Atreve-te */}
                            {item.pratoId === 'menu_atrevete' && (
                                <button
                                    onClick={() => router.push(`/menu-atrevete?editId=${item.id}`)}
                                    className="text-xs text-[var(--atreve-primary)] hover:underline flex items-center gap-1"
                                >
                                    ✏️ Editar
                                </button>
                            )}
                        </div>
                    </Card>
                ))}
            </div>

            {/* Footer */}
            <div className="fixed bottom-0 left-0 right-0 p-6 glass-panel rounded-t-3xl z-50 flex flex-col gap-4">
                <div className="flex justify-between items-end">
                    <span className="text-[var(--atreve-text-muted)]">Total a Pagar</span>
                    <span className="text-3xl font-bold text-[var(--atreve-primary)]">
                        €{currentOrder.total.toFixed(2)}
                    </span>
                </div>

                <div className="flex flex-col gap-3">
                    <Button
                        variant="primary"
                        fullWidth
                        onClick={handleGoToPayment}
                        className="py-4 text-lg"
                    >
                        Escolher Pagamento
                    </Button>

                    <Button
                        variant="secondary"
                        fullWidth
                        onClick={handleClearOrder}
                        className="py-3 text-sm border-red-500/30 text-red-400 hover:bg-red-500/10"
                    >
                        Limpar Pedido
                    </Button>
                </div>
            </div>
        </div>
    );
}
