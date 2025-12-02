'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';
import Image from 'next/image';
import UpsellModal, { UpsellItem } from '@/components/UpsellModal';

export default function CartPage() {
    const router = useRouter();
    const { items, removeItem, clearCart, getTotal, orderNotes, setOrderNotes, addItem, selectedTableId, selectedTableCode } = useCartStore();
    const [sending, setSending] = useState(false);
    const [showUpsellModal, setShowUpsellModal] = useState(false);
    const total = getTotal();

    // Iniciar processo de checkout (mostra upsell primeiro)
    const handleStartCheckout = () => {
        if (items.length === 0) return;
        setShowUpsellModal(true);
    };

    // Adicionar item do upsell ao carrinho
    const handleAddUpsellItem = (item: UpsellItem) => {
        addItem({
            id: item.id.toString(),
            name: item.nome,
            price: item.preco,
            quantity: 1,
            image: item.imagem || '/menus/placeholder.png'
        });
    };

    // Confirmar envio do pedido
    const handleSendOrder = async () => {
        if (items.length === 0) return;

        setShowUpsellModal(false);
        setSending(true);

        try {
            const response = await fetch('/api/pedidos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    mesa_id: selectedTableId, // Enviar o ID da mesa
                    itens: items.map(item => ({
                        prato_id: item.id,
                        nome: item.name,
                        quantidade: item.quantity,
                        preco_unitario: item.price,
                        notas: item.notes,
                        opcoes: item.selectedOptions
                    })),
                    notas: orderNotes,
                    total: getTotal() // Recalcular total após possíveis adições
                })
            });

            const data = await response.json();

            if (data.success) {
                clearCart();
                router.push(`/pedido/${data.data.pedido_id}`);
            } else {
                alert('Erro ao enviar pedido. Tente novamente.');
            }
        } catch (error) {
            console.error('Erro ao enviar pedido:', error);
            alert('Erro ao enviar pedido. Tente novamente.');
        } finally {
            setSending(false);
        }
    };

    const handleClearOrder = () => {
        if (confirm('Tens a certeza que queres limpar o pedido?')) {
            clearCart();
            router.push('/menu');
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
        if (item.image && item.image !== '/menus/placeholder.png') {
            return item.image;
        }
        if (item.id === 'menu_atrevete') {
            return '/menus/atrevete_a_escolher/completo.jpg';
        }
        return item.image || '/menus/placeholder.png';
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col items-center justify-center p-6 text-center">
                <div className="animate-fade-in-up space-y-6">
                    <div className="w-24 h-24 glass-card rounded-full flex items-center justify-center mx-auto">
                        <span className="text-5xl">🛒</span>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white/90 mb-2">O teu pedido está vazio</h2>
                        <p className="text-white/50">Adiciona pratos deliciosos ao teu pedido</p>
                    </div>
                    <button
                        onClick={() => router.push('/menu')}
                        className="btn-gold px-10 py-4 text-lg"
                    >
                        Ver Menu
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen text-white pb-72">
            {/* Header */}
            <header className="header-glass sticky top-0 z-50 safe-area-top">
                <div className="flex items-center justify-between px-5 py-4">
                    <button
                        onClick={() => router.back()}
                        className="btn-icon"
                        aria-label="Voltar"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>
                    <div className="text-center">
                        <h1 className="text-xl font-bold">O Teu Pedido</h1>
                        {selectedTableCode && (
                            <p className="text-sm text-[#D4A03A] font-medium">{selectedTableCode}</p>
                        )}
                    </div>
                    <div className="w-12" />
                </div>
            </header>

            <main className="px-5 pt-6">
                {/* Add More Items Button */}
                <button
                    onClick={() => router.push('/menu')}
                    className="w-full mb-6 py-5 glass-card border-2 border-dashed border-white/15 hover:border-[#D4A03A]/50 rounded-2xl text-white/60 hover:text-white font-medium transition-all flex items-center justify-center gap-3 group"
                >
                    <span className="w-8 h-8 rounded-full bg-[#D4A03A]/20 flex items-center justify-center text-[#D4A03A] group-hover:bg-[#D4A03A]/30 transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                    </span>
                    <span>Adicionar mais itens</span>
                </button>

                {/* Cart Items */}
                <div className="flex flex-col gap-4">
                    {items.map((item, index) => (
                        <div
                            key={item.cartItemId}
                            className="glass-card p-5 animate-fade-in-up"
                            style={{ animationDelay: `${index * 50}ms`, opacity: 0 }}
                        >
                            <div className="flex gap-4">
                                {/* Image */}
                                <div className="w-20 h-20 rounded-2xl overflow-hidden relative flex-shrink-0 bg-white/5">
                                    <Image
                                        src={getCartItemImage(item)}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = '/menus/placeholder.png';
                                        }}
                                    />
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="badge-gold">
                                                {item.quantity}x
                                            </span>
                                            <h3 className="font-bold text-base text-white truncate">{item.name}</h3>
                                        </div>
                                        <span className="font-bold text-[#D4A03A] text-lg whitespace-nowrap">
                                            €{(item.price * item.quantity).toFixed(2)}
                                        </span>
                                    </div>

                                    {/* Selected Options */}
                                    {item.selectedOptions && item.selectedOptions.length > 0 && (
                                        <div className="space-y-1 mb-2">
                                            {item.selectedOptions.map((opt, i) => (
                                                <div key={i} className="text-sm text-white/50 flex justify-between">
                                                    <span>• {opt.choiceName}</span>
                                                    {opt.priceExtra > 0 && (
                                                        <span className="text-[#D4A03A] text-xs">+€{opt.priceExtra.toFixed(2)}</span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Notes */}
                                    {item.notes && (
                                        <div className="text-sm text-amber-400/80 italic bg-amber-500/10 px-3 py-1.5 rounded-lg inline-block">
                                            📝 {item.notes}
                                        </div>
                                    )}

                                    {/* Actions */}
                                    <div className="flex gap-4 mt-3">
                                        <button
                                            onClick={() => handleEditItem(item)}
                                            className="text-white/40 hover:text-white text-sm font-medium transition-colors"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => removeItem(item.cartItemId)}
                                            className="text-white/40 hover:text-red-400 text-sm font-medium transition-colors"
                                        >
                                            Remover
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Notes */}
                <div className="mt-8 animate-fade-in" style={{ animationDelay: '200ms', opacity: 0 }}>
                    <label className="block text-sm font-semibold text-white/60 mb-3 uppercase tracking-wider">
                        Notas do Pedido (Opcional)
                    </label>
                    <textarea
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        placeholder="Ex: Trazer tudo junto, alergias..."
                        className="input-glass w-full h-28 resize-none"
                    />
                </div>
            </main>

            {/* Footer */}
            <div className="fixed bottom-0 left-0 right-0 glass-panel p-5 z-50 safe-area-bottom">
                <div className="flex justify-between items-center mb-5">
                    <span className="text-white/60 font-medium">Total a Pagar</span>
                    <span className="text-3xl font-bold text-gradient-gold">
                        €{total.toFixed(2)}
                    </span>
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={handleStartCheckout}
                        disabled={sending}
                        className={`btn-gold w-full py-5 text-lg ${sending ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {sending ? (
                            <span className="flex items-center justify-center gap-3">
                                <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                A enviar...
                            </span>
                        ) : (
                            'Enviar Pedido'
                        )}
                    </button>

                    <button
                        onClick={handleClearOrder}
                        className="w-full py-3 text-sm text-red-400/80 hover:text-red-400 transition-colors font-medium"
                    >
                        Limpar Pedido
                    </button>
                </div>
            </div>

            {/* Modal de Upsell - Sugestões antes do checkout */}
            <UpsellModal
                isOpen={showUpsellModal}
                onClose={() => setShowUpsellModal(false)}
                onAddItem={handleAddUpsellItem}
                onConfirmCheckout={handleSendOrder}
                cartTotal={getTotal()}
            />
        </div>
    );
}
