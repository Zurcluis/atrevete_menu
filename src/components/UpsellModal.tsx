'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

export interface UpsellItem {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string | null;
    categoria_nome: string;
}

interface UpsellModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddItem: (item: UpsellItem) => void;
    onConfirmCheckout: () => void;
    cartTotal: number;
}

// Categorias de upsell no final do pedido
const upsellCategories = [
    {
        key: 'sobremesa',
        title: 'Algo doce para finalizar?',
        subtitle: 'As nossas sobremesas são irresistíveis!',
        icon: '🍰',
        bgGradient: 'from-pink-500/20 to-purple-500/20',
        borderColor: 'border-pink-500/30',
    },
    {
        key: 'cafe_digestivo',
        title: 'Um café ou digestivo?',
        subtitle: 'O toque perfeito para terminar a refeição',
        icon: '☕',
        bgGradient: 'from-amber-500/20 to-orange-500/20',
        borderColor: 'border-amber-500/30',
    },
];

export const UpsellModal: React.FC<UpsellModalProps> = ({
    isOpen,
    onClose,
    onAddItem,
    onConfirmCheckout,
    cartTotal,
}) => {
    const [upsellItems, setUpsellItems] = useState<Record<string, UpsellItem[]>>({});
    const [loading, setLoading] = useState(true);
    const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
    const [currentStep, setCurrentStep] = useState(0);

    // Fechar com ESC
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
    }, [onClose]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
            fetchUpsellItems();
            setCurrentStep(0);
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, handleKeyDown]);

    const fetchUpsellItems = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/sugestoes/checkout');
            const data = await response.json();
            if (data.success) {
                setUpsellItems(data.data);
            }
        } catch (error) {
            console.error('Erro ao buscar sugestões de checkout:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddItem = (item: UpsellItem) => {
        onAddItem(item);
        setAddedItems(prev => new Set(prev).add(item.id));
    };

    const handleNext = () => {
        if (currentStep < upsellCategories.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            onConfirmCheckout();
        }
    };

    const handleSkip = () => {
        if (currentStep < upsellCategories.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            onConfirmCheckout();
        }
    };

    // Se não há items para nenhuma categoria, ir direto para checkout
    // Este useEffect DEVE estar antes de qualquer return condicional
    useEffect(() => {
        if (isOpen && !loading && Object.values(upsellItems).every(items => items.length === 0)) {
            onConfirmCheckout();
        }
    }, [isOpen, loading, upsellItems, onConfirmCheckout]);

    // Calcular valores derivados antes do return condicional
    const currentCategory = upsellCategories[currentStep];
    const currentItems = upsellItems[currentCategory.key] || [];
    const hasItems = currentItems.length > 0;
    const isLastStep = currentStep === upsellCategories.length - 1;
    const addedCount = Array.from(addedItems).filter(id => 
        currentItems.some(item => item.id === id)
    ).length;

    // Return condicional DEPOIS de todos os hooks
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/85 backdrop-blur-md animate-fade-in"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-lg max-h-[85vh] bg-[#1A1A1C] rounded-3xl overflow-hidden animate-scale-in shadow-2xl border border-white/10">
                {/* Progress Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-white/10">
                    <div 
                        className="h-full bg-gradient-to-r from-[#D4A03A] to-[#E8B84A] transition-all duration-500"
                        style={{ width: `${((currentStep + 1) / upsellCategories.length) * 100}%` }}
                    />
                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/50 hover:text-white transition-colors"
                    aria-label="Fechar"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                {/* Header */}
                <div className={`px-6 pt-8 pb-6 bg-gradient-to-br ${currentCategory.bgGradient} border-b ${currentCategory.borderColor}`}>
                    <div className="text-center">
                        <span className="text-5xl mb-3 block animate-bounce-soft">{currentCategory.icon}</span>
                        <h2 className="text-2xl font-bold text-white mb-2">
                            {currentCategory.title}
                        </h2>
                        <p className="text-white/60 text-sm">
                            {currentCategory.subtitle}
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="overflow-y-auto max-h-[calc(85vh-280px)] p-5">
                    {loading ? (
                        <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex gap-4 animate-pulse p-3 bg-white/5 rounded-2xl">
                                    <div className="w-20 h-20 rounded-xl bg-white/10" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-white/10 rounded w-3/4" />
                                        <div className="h-3 bg-white/5 rounded w-full" />
                                        <div className="h-6 bg-white/10 rounded-lg w-20" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : !hasItems ? (
                        <div className="text-center py-10">
                            <span className="text-4xl mb-3 block">🙂</span>
                            <p className="text-white/50">Sem sugestões disponíveis nesta categoria</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {currentItems.map((item, index) => {
                                const isAdded = addedItems.has(item.id);
                                return (
                                    <div
                                        key={item.id}
                                        className={`flex items-center gap-4 p-4 rounded-2xl border transition-all animate-fade-in-up ${
                                            isAdded
                                                ? 'bg-emerald-500/10 border-emerald-500/40'
                                                : 'bg-white/5 border-white/10 hover:bg-white/[0.08]'
                                        }`}
                                        style={{ animationDelay: `${index * 80}ms`, opacity: 0 }}
                                    >
                                        {/* Image */}
                                        {item.imagem && (
                                            <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-black/30">
                                                <Image
                                                    src={item.imagem}
                                                    alt={item.nome}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-white text-base truncate">
                                                {item.nome}
                                            </h4>
                                            {item.descricao && (
                                                <p className="text-white/40 text-sm line-clamp-1 mt-0.5">
                                                    {item.descricao}
                                                </p>
                                            )}
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className="text-[#D4A03A] font-bold">
                                                    €{item.preco.toFixed(2)}
                                                </span>
                                                {isAdded && (
                                                    <span className="text-xs text-emerald-400 flex items-center gap-1">
                                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                            <polyline points="20 6 9 17 4 12" />
                                                        </svg>
                                                        Adicionado
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Add Button */}
                                        <button
                                            onClick={() => handleAddItem(item)}
                                            disabled={isAdded}
                                            className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex-shrink-0 ${
                                                isAdded
                                                    ? 'bg-emerald-500/20 text-emerald-400 cursor-default'
                                                    : 'bg-[#D4A03A] text-black hover:bg-[#E8B84A] active:scale-95'
                                            }`}
                                        >
                                            {isAdded ? '✓' : '+ Adicionar'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-white/10 bg-[#1A1A1C]/95 backdrop-blur-sm safe-area-bottom">
                    {/* Cart Total */}
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-white/50 text-sm">Total do Pedido</span>
                        <span className="text-xl font-bold text-gradient-gold">
                            €{cartTotal.toFixed(2)}
                        </span>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={handleSkip}
                            className="flex-1 py-4 rounded-2xl font-semibold text-white/60 bg-white/10 hover:bg-white/15 transition-colors"
                        >
                            {isLastStep ? 'Não, obrigado' : 'Saltar'}
                        </button>
                        <button
                            onClick={handleNext}
                            className="flex-1 py-4 rounded-2xl font-bold bg-gradient-to-r from-[#D4A03A] to-[#E8B84A] text-black hover:from-[#E8B84A] hover:to-[#F0C05A] transition-all shadow-lg shadow-[#D4A03A]/30"
                        >
                            {isLastStep ? (
                                <span className="flex items-center justify-center gap-2">
                                    Enviar Pedido
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="22" y1="2" x2="11" y2="13" />
                                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                    </svg>
                                </span>
                            ) : (
                                `Continuar ${addedCount > 0 ? `(${addedCount} adicionado${addedCount > 1 ? 's' : ''})` : ''}`
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Adicionar animação suave de bounce
const style = `
@keyframes bounce-soft {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
}
.animate-bounce-soft {
    animation: bounce-soft 2s ease-in-out infinite;
}
`;

// Adicionar styles ao document
if (typeof document !== 'undefined') {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = style;
    document.head.appendChild(styleSheet);
}

export default UpsellModal;

