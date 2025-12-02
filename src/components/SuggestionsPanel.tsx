'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export interface SuggestionItem {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string | null;
    tipo_sugestao: string;
    mensagem_sugestao?: string;
}

interface SuggestionsPanelProps {
    pratoId: number;
    pratoNome: string;
    onAddSuggestion: (item: SuggestionItem) => void;
    onClose: () => void;
    isOpen: boolean;
}

// Mensagens contextuais por tipo de sugestão
const suggestionMessages: Record<string, { title: string; subtitle: string; icon: string }> = {
    entrada: {
        title: 'Enquanto espera...',
        subtitle: 'Experimente uma das nossas entradas!',
        icon: '🥗',
    },
    acompanhamento: {
        title: 'Combina na perfeição!',
        subtitle: 'Adicione um acompanhamento',
        icon: '🍟',
    },
    extra: {
        title: 'Torne-o ainda melhor!',
        subtitle: 'Extras recomendados',
        icon: '✨',
    },
    bebida: {
        title: 'Para acompanhar',
        subtitle: 'Bebidas que harmonizam',
        icon: '🍷',
    },
};

export const SuggestionsPanel: React.FC<SuggestionsPanelProps> = ({
    pratoId,
    pratoNome,
    onAddSuggestion,
    onClose,
    isOpen,
}) => {
    const [suggestions, setSuggestions] = useState<SuggestionItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [addedItems, setAddedItems] = useState<Set<number>>(new Set());

    useEffect(() => {
        if (isOpen && pratoId) {
            fetchSuggestions();
        }
    }, [isOpen, pratoId]);

    const fetchSuggestions = async () => {
        setLoading(true);
        try {
            const response = await fetch(`/api/sugestoes/${pratoId}?momento=ao_selecionar`);
            const data = await response.json();
            if (data.success) {
                setSuggestions(data.data);
            }
        } catch (error) {
            console.error('Erro ao buscar sugestões:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddItem = (item: SuggestionItem) => {
        onAddSuggestion(item);
        setAddedItems(prev => new Set(prev).add(item.id));
        
        // Reset visual feedback after 2s
        setTimeout(() => {
            setAddedItems(prev => {
                const next = new Set(prev);
                next.delete(item.id);
                return next;
            });
        }, 2000);
    };

    if (!isOpen) return null;

    // Agrupar sugestões por tipo
    const groupedSuggestions = suggestions.reduce((acc, item) => {
        const tipo = item.tipo_sugestao || 'extra';
        if (!acc[tipo]) acc[tipo] = [];
        acc[tipo].push(item);
        return acc;
    }, {} as Record<string, SuggestionItem[]>);

    const hasNoSuggestions = !loading && suggestions.length === 0;

    return (
        <div className="fixed inset-0 z-[90] flex items-end justify-center">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
                onClick={onClose}
            />

            {/* Panel */}
            <div className="relative w-full max-w-lg max-h-[70vh] bg-[#1A1A1C] rounded-t-3xl overflow-hidden animate-slide-in-up shadow-2xl border-t border-x border-white/10">
                {/* Drag Handle */}
                <div className="flex justify-center pt-3 pb-1">
                    <div className="w-10 h-1 bg-white/20 rounded-full" />
                </div>

                {/* Header */}
                <div className="px-5 pt-2 pb-4 border-b border-white/10">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-bold text-white">
                                Adicionaste: {pratoNome}
                            </h3>
                            <p className="text-sm text-white/50">
                                Que tal complementar o teu pedido?
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="overflow-y-auto max-h-[calc(70vh-150px)] p-5 space-y-6">
                    {loading ? (
                        // Loading skeleton
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex gap-4 animate-pulse">
                                    <div className="w-20 h-20 rounded-xl bg-white/10" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-white/10 rounded w-3/4" />
                                        <div className="h-3 bg-white/5 rounded w-1/2" />
                                        <div className="h-8 bg-white/10 rounded-lg w-24" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : hasNoSuggestions ? (
                        // No suggestions
                        <div className="text-center py-8">
                            <span className="text-4xl mb-3 block">👍</span>
                            <p className="text-white/50">Boa escolha! Não há sugestões adicionais.</p>
                        </div>
                    ) : (
                        // Grouped suggestions
                        Object.entries(groupedSuggestions).map(([tipo, items]) => {
                            const config = suggestionMessages[tipo] || suggestionMessages.extra;
                            return (
                                <div key={tipo} className="space-y-3">
                                    {/* Section Header */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl">{config.icon}</span>
                                        <div>
                                            <h4 className="font-semibold text-white text-sm">{config.title}</h4>
                                            <p className="text-xs text-white/40">{config.subtitle}</p>
                                        </div>
                                    </div>

                                    {/* Items */}
                                    <div className="space-y-2">
                                        {items.map((item, index) => {
                                            const isAdded = addedItems.has(item.id);
                                            return (
                                                <div
                                                    key={item.id}
                                                    className={`flex items-center gap-3 p-3 rounded-2xl bg-white/5 border transition-all animate-fade-in-up ${
                                                        isAdded 
                                                            ? 'border-emerald-500/50 bg-emerald-500/10' 
                                                            : 'border-white/10 hover:bg-white/[0.08]'
                                                    }`}
                                                    style={{ animationDelay: `${index * 50}ms`, opacity: 0 }}
                                                >
                                                    {/* Image */}
                                                    {item.imagem && (
                                                        <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-black/20">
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
                                                        <h5 className="font-semibold text-white text-sm truncate">
                                                            {item.nome}
                                                        </h5>
                                                        {item.mensagem_sugestao && (
                                                            <p className="text-xs text-[#D4A03A] mt-0.5">
                                                                {item.mensagem_sugestao}
                                                            </p>
                                                        )}
                                                        <p className="text-[#D4A03A] font-bold text-sm mt-1">
                                                            +€{item.preco.toFixed(2)}
                                                        </p>
                                                    </div>

                                                    {/* Add Button */}
                                                    <button
                                                        onClick={() => handleAddItem(item)}
                                                        disabled={isAdded}
                                                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${
                                                            isAdded
                                                                ? 'bg-emerald-500 text-white'
                                                                : 'bg-[#D4A03A] text-black hover:bg-[#E8B84A]'
                                                        }`}
                                                    >
                                                        {isAdded ? (
                                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                                <polyline points="20 6 9 17 4 12" />
                                                            </svg>
                                                        ) : (
                                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                                <line x1="12" y1="5" x2="12" y2="19" />
                                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                            </svg>
                                                        )}
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-white/10 bg-[#1A1A1C]/95 safe-area-bottom">
                    <button
                        onClick={onClose}
                        className="w-full py-4 rounded-2xl font-semibold text-white bg-white/10 hover:bg-white/15 transition-colors"
                    >
                        Continuar a Pedir
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SuggestionsPanel;

