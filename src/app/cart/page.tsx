'use client';

import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';
import { useStore } from '@/store/store';

export default function CartPage() {
    const router = useRouter();
    const { items, removeItem, clearCart, getTotal, orderNotes, setOrderNotes } = useCartStore();
    const { selectedTableId, addToOrder, sendOrder } = useStore();
    const total = getTotal();

    const handleSendOrder = () => {
        if (!selectedTableId) {
            alert('Erro: Nenhuma mesa selecionada. Por favor volte ao início.');
            router.push('/select-table');
            return;
        }

        if (confirm('Confirmar envio do pedido para a cozinha?')) {
            // Transfer items from local cart to global order store
            items.forEach(item => {
                addToOrder(selectedTableId, {
                    nomePrato: item.name,
                    quantidade: item.quantity,
                    precoUnitario: item.price,
                    isPersonalizado: !!item.selectedOptions,
                    notas: item.notes,
                    pratoId: item.id,
                    menuConfig: item.menuConfig,
                    ingredientesExtras: [] // Map if needed, but for now empty
                });
            });

            // Send the order
            sendOrder(selectedTableId);

            // Clear local cart
            clearCart();

            alert('Pedido enviado com sucesso!');
            router.push('/menu');
        }
    };

    const handleClearOrder = () => {
        if (confirm('Tens a certeza que queres limpar o pedido?')) {
            clearCart();
            router.push('/menu');
        }
    };

    const handleRestart = () => {
        if (confirm('Tens a certeza que queres recomeçar? O teu pedido atual será perdido.')) {
            clearCart();
            router.push('/select-table');
        }
    };

    const handleEditItem = (item: import('@/store/cart-store').CartItem) => {
        if (item.id === 'menu_atrevete') {
            router.push(`/menu-atrevete?editId=${item.cartItemId}`);
        } else {
            router.push(`/produto/${item.id}?editId=${item.cartItemId}`);
        }
    };

    const getCartItemImage = (item: import('@/store/cart-store').CartItem) => {
        // Fix for legacy items with .png extension
        if (item.id === 'menu_atrevete') {
            return '/menus/atrevete_a_escolher/completo.jpg';
        }
        return item.image || '/menus/atrevete_a_escolher/inicio.png';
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
        <div className="min-h-screen bg-black text-white pb-60 pt-6 px-4">
            <header className="flex items-center justify-between mb-8 sticky top-0 bg-black/80 backdrop-blur-xl p-4 -mx-4 z-10 border-b border-white/10">
                <button onClick={() => router.back()} className="text-white/60 hover:text-white">← Voltar</button>
                <h1 className="text-xl font-bold">Pedido da Mesa</h1>
                <button
                    onClick={handleRestart}
                    className="text-xs text-white/40 hover:text-white border border-white/10 rounded-full px-3 py-1"
                >
                    Recomeçar
                </button>
            </header>

            <div className="flex flex-col gap-4">
                {items.map((item) => (
                    <div key={item.cartItemId} className="bg-white/5 rounded-2xl p-5 border border-white/10 flex justify-between items-start">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                {/* Image Thumbnail */}
                                <div className="w-12 h-12 rounded-lg overflow-hidden relative flex-shrink-0">
                                    <img
                                        src={getCartItemImage(item)}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = '/menus/atrevete_a_escolher/inicio.png';
                                        }}
                                    />
                                </div>
                                <div>
                                    <span className="bg-[#FF6B2C] text-white text-xs font-bold px-2 py-1 rounded-full mr-2">
                                        {item.quantity}x
                                    </span>
                                    <h3 className="font-bold text-lg inline">{item.name}</h3>
                                </div>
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

                            {item.notes && (
                                <div className="pl-9 mt-2 text-sm text-yellow-500/80 italic">
                                    Nota: {item.notes}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col items-end gap-3 ml-4">
                            <span className="font-bold text-[#FF6B2C] text-lg">
                                {(item.price * item.quantity).toFixed(2)}€
                            </span>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleEditItem(item)}
                                    className="text-white/40 hover:text-white text-sm transition-colors"
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => removeItem(item.cartItemId)}
                                    className="text-white/40 hover:text-red-400 text-sm transition-colors"
                                >
                                    Remover
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Order Notes */}
            <div className="mt-8 mb-4">
                <label className="block text-sm font-medium text-white/60 mb-2">
                    Notas do Pedido (Opcional)
                </label>
                <textarea
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Ex: Trazer tudo junto, alergias..."
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[#FF6B2C] focus:outline-none transition-all resize-none h-24"
                />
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
                        onClick={handleSendOrder}
                        className="w-full bg-[#FF6B2C] hover:bg-[#FF5722] text-white font-bold py-4 rounded-2xl text-lg transition-all shadow-lg shadow-[#FF6B2C]/20"
                    >
                        Enviar Pedido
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
