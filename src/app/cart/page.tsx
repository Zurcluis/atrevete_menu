'use client';

import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';

export default function CartPage() {
    const router = useRouter();
    const { items, removeItem, clearCart, getTotal } = useCartStore();
    const total = getTotal();

    const handleGoToPayment = () => {
        router.push('/payment');
    };

    const handleClearOrder = () => {
        if (confirm('Tens a certeza que queres limpar o pedido?')) {
            clearCart();
            router.push('/menu');
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center space-y-6">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center">
                    <span className="text-4xl">🛒</span>
                </div>
                <h2 className="text-2xl font-bold text-white/80">O teu pedido está vazio</h2>
                <button
                    onClick={() => router.push('/menu')}
                    className="bg-[#FF6B2C] px-8 py-3 rounded-full font-bold text-white hover:bg-[#FF5722] transition-colors"
                >
                    Voltar ao Menu
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white pb-40 pt-6 px-4">
            <header className="flex items-center justify-between mb-8 sticky top-0 bg-black/80 backdrop-blur-xl p-4 -mx-4 z-10 border-b border-white/10">
                <button onClick={() => router.back()} className="text-white/60 hover:text-white">← Voltar</button>
                <h1 className="text-xl font-bold">Pedido da Mesa</h1>
                <div className="w-8" />
            </header>

            <div className="flex flex-col gap-4">
                {items.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="bg-white/5 rounded-2xl p-5 border border-white/10 flex justify-between items-start">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-[#FF6B2C] text-white text-xs font-bold px-2 py-1 rounded-full">
                                    {item.quantity}x
                                </span>
                                <h3 className="font-bold text-lg">{item.name}</h3>
                            </div>

                            {item.selectedOptions && item.selectedOptions.length > 0 && (
                                <div className="pl-9 space-y-1">
                                    {item.selectedOptions.map((opt, i) => (
                                        <div key={i} className="text-sm text-white/50 flex justify-between">
                                            <span>• {opt.choiceName}</span>
                                            {opt.priceExtra > 0 && (
                                                <span className="text-[#FF6B2C] text-xs">+ {opt.priceExtra.toFixed(2)}€</span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col items-end gap-3 ml-4">
                            <span className="font-bold text-[#FF6B2C] text-lg">
                                {(item.price * item.quantity).toFixed(2)}€
                            </span>
                            <button
                                onClick={() => removeItem(item.id, item.selectedOptions)}
                                className="text-white/40 hover:text-red-400 text-sm transition-colors"
                            >
                                Remover
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-black/90 backdrop-blur-xl border-t border-white/10 z-50 flex flex-col gap-4">
                <div className="flex justify-between items-end mb-2">
                    <span className="text-white/60">Total a Pagar</span>
                    <span className="text-3xl font-bold text-[#FF6B2C]">
                        {total.toFixed(2)}€
                    </span>
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={handleGoToPayment}
                        className="w-full bg-[#FF6B2C] hover:bg-[#FF5722] text-white font-bold py-4 rounded-2xl text-lg transition-all shadow-lg shadow-[#FF6B2C]/20"
                    >
                        Escolher Pagamento
                    </button>

                    <button
                        onClick={handleClearOrder}
                        className="w-full py-3 text-sm text-red-400 hover:text-red-300 transition-colors"
                    >
                        Limpar Pedido
                    </button>
                </div>
            </div>
        </div>
    );
}
