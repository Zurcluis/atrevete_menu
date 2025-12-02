'use client';

import { useEffect, useCallback } from 'react';
import Image from 'next/image';

export interface DishDetails {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string | null;
    ingredientes_principais?: string;
    alergenios?: string[];
    tags_dieteticas?: string[];
    bebida_sugerida?: string;
    tempo_preparacao_min?: number;
    calorias?: number;
    destaque?: boolean;
}

interface DishDetailModalProps {
    dish: DishDetails | null;
    isOpen: boolean;
    onClose: () => void;
    onAddToCart: (dish: DishDetails) => void;
}

// Mapeamento de ícones para tags dietéticas
const dietaryIcons: Record<string, { icon: string; label: string; color: string }> = {
    vegetariano: { icon: '🥬', label: 'Vegetariano', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
    vegan: { icon: '🌱', label: 'Vegan', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
    sem_gluten: { icon: '🌾', label: 'Sem Glúten', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
    sem_lactose: { icon: '🥛', label: 'Sem Lactose', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    picante: { icon: '🌶️', label: 'Picante', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
    low_carb: { icon: '🥗', label: 'Low Carb', color: 'bg-teal-500/20 text-teal-400 border-teal-500/30' },
    proteico: { icon: '💪', label: 'Rico em Proteína', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
};

// Mapeamento de ícones para alergénios
const allergenIcons: Record<string, { icon: string; label: string }> = {
    gluten: { icon: '🌾', label: 'Glúten' },
    lactose: { icon: '🥛', label: 'Lactose' },
    ovos: { icon: '🥚', label: 'Ovos' },
    peixe: { icon: '🐟', label: 'Peixe' },
    marisco: { icon: '🦐', label: 'Marisco' },
    amendoim: { icon: '🥜', label: 'Amendoim' },
    frutos_secos: { icon: '🌰', label: 'Frutos Secos' },
    soja: { icon: '🫘', label: 'Soja' },
    sesamo: { icon: '🫓', label: 'Sésamo' },
    mostarda: { icon: '🌿', label: 'Mostarda' },
    sulfitos: { icon: '🍷', label: 'Sulfitos' },
    aipo: { icon: '🥬', label: 'Aipo' },
    moluscos: { icon: '🐚', label: 'Moluscos' },
    tremocos: { icon: '🫛', label: 'Tremoços' },
};

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
    dish,
    isOpen,
    onClose,
    onAddToCart,
}) => {
    // Fechar com ESC
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
    }, [onClose]);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, handleKeyDown]);

    if (!isOpen || !dish) return null;

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) onClose();
    };

    const handleAddAndClose = () => {
        onAddToCart(dish);
        onClose();
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={handleBackdropClick}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in" />

            {/* Modal */}
            <div className="relative w-full max-w-lg max-h-[90vh] bg-[#1A1A1C] rounded-t-3xl sm:rounded-3xl overflow-hidden animate-slide-in-up shadow-2xl border border-white/10">
                {/* Drag Handle (mobile) */}
                <div className="sm:hidden flex justify-center pt-3 pb-1">
                    <div className="w-10 h-1 bg-white/20 rounded-full" />
                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white transition-colors border border-white/10"
                    aria-label="Fechar"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                {/* Scrollable Content */}
                <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
                    {/* Image */}
                    {dish.imagem && (
                        <div className="relative w-full aspect-[16/10] bg-black/30">
                            <Image
                                src={dish.imagem}
                                alt={dish.nome}
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1C] via-transparent to-transparent" />
                            
                            {/* Destaque Badge */}
                            {dish.destaque && (
                                <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#D4A03A] text-black text-xs font-bold rounded-full flex items-center gap-1.5 shadow-lg">
                                    <span>⭐</span>
                                    <span>Chef Recomenda</span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Content */}
                    <div className="p-6 space-y-5">
                        {/* Header */}
                        <div>
                            <div className="flex items-start justify-between gap-3 mb-2">
                                <h2 className="text-2xl font-bold text-white">{dish.nome}</h2>
                                <span className="text-2xl font-bold text-[#D4A03A] whitespace-nowrap">
                                    €{dish.preco.toFixed(2)}
                                </span>
                            </div>
                            
                            {/* Meta info */}
                            <div className="flex items-center gap-4 text-sm text-white/50">
                                {dish.tempo_preparacao_min && (
                                    <div className="flex items-center gap-1.5">
                                        <span>⏱️</span>
                                        <span>~{dish.tempo_preparacao_min} min</span>
                                    </div>
                                )}
                                {dish.calorias && (
                                    <div className="flex items-center gap-1.5">
                                        <span>🔥</span>
                                        <span>{dish.calorias} kcal</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        {dish.descricao && (
                            <p className="text-white/70 text-base leading-relaxed">
                                {dish.descricao}
                            </p>
                        )}

                        {/* Dietary Tags */}
                        {dish.tags_dieteticas && dish.tags_dieteticas.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {dish.tags_dieteticas.map((tag) => {
                                    const tagInfo = dietaryIcons[tag] || { icon: '📋', label: tag, color: 'bg-white/10 text-white/70 border-white/20' };
                                    return (
                                        <span
                                            key={tag}
                                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${tagInfo.color}`}
                                        >
                                            <span>{tagInfo.icon}</span>
                                            <span>{tagInfo.label}</span>
                                        </span>
                                    );
                                })}
                            </div>
                        )}

                        {/* Ingredients */}
                        {dish.ingredientes_principais && (
                            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                                <h3 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <span>🍳</span>
                                    Ingredientes Principais
                                </h3>
                                <p className="text-white/80 text-sm leading-relaxed">
                                    {dish.ingredientes_principais}
                                </p>
                            </div>
                        )}

                        {/* Allergens Warning */}
                        {dish.alergenios && dish.alergenios.length > 0 && (
                            <div className="bg-amber-500/10 rounded-2xl p-4 border border-amber-500/20">
                                <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                    <span>⚠️</span>
                                    Alergénios
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {dish.alergenios.map((allergen) => {
                                        const allergenInfo = allergenIcons[allergen] || { icon: '⚠️', label: allergen };
                                        return (
                                            <span
                                                key={allergen}
                                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/15 rounded-lg text-xs text-amber-300 border border-amber-500/20"
                                            >
                                                <span>{allergenInfo.icon}</span>
                                                <span>{allergenInfo.label}</span>
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Wine/Drink Pairing */}
                        {dish.bebida_sugerida && (
                            <div className="bg-purple-500/10 rounded-2xl p-4 border border-purple-500/20">
                                <h3 className="text-sm font-semibold text-purple-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                                    <span>🍷</span>
                                    Harmonização Sugerida
                                </h3>
                                <p className="text-white/80 text-sm">
                                    {dish.bebida_sugerida}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer - Add to Cart */}
                <div className="sticky bottom-0 p-5 bg-[#1A1A1C]/95 backdrop-blur-sm border-t border-white/10 safe-area-bottom">
                    <button
                        onClick={handleAddAndClose}
                        className="btn-gold w-full py-4 text-lg font-semibold flex items-center justify-center gap-2"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Adicionar ao Pedido
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DishDetailModal;

