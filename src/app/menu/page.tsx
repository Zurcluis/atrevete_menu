'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useCartStore } from '@/store/cart-store';
import DishDetailModal, { DishDetails } from '@/components/DishDetailModal';
import SuggestionsPanel, { SuggestionItem } from '@/components/SuggestionsPanel';

interface Categoria {
    id: number;
    nome: string;
    ordem: number;
    total_pratos: number;
}

interface Prato {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string;
    permitir_personalizar: boolean;
    pode_mostrar_na_mesa: boolean;
    configuracao: Record<string, unknown> | null;
    ingredientes_principais?: string;
    alergenios?: string[];
    tags_dieteticas?: string[];
    bebida_sugerida?: string;
    tempo_preparacao_min?: number;
    calorias?: number;
    destaque?: boolean;
}

function MenuContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const categoriaParam = searchParams.get('categoria');
    const { addItem, items } = useCartStore();

    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [pratos, setPratos] = useState<Prato[]>([]);
    const [activeCategoriaId, setActiveCategoriaId] = useState<number | null>(null);
    const [activeCategoriaNome, setActiveCategoriaNome] = useState<string>('');
    const [loading, setLoading] = useState(true);
    const [loadingPratos, setLoadingPratos] = useState(false);
    const [addedItems, setAddedItems] = useState<Set<number>>(new Set());

    // Estados para modal de detalhes e sugestões
    const [selectedDish, setSelectedDish] = useState<DishDetails | null>(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isSuggestionsPanelOpen, setIsSuggestionsPanelOpen] = useState(false);
    const [lastAddedDish, setLastAddedDish] = useState<{ id: number; nome: string } | null>(null);

    const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

    const fetchCategorias = useCallback(async () => {
        try {
            const response = await fetch('/api/menu');
            const data = await response.json();
            if (data.success) {
                setCategorias(data.data);
                const initialCategoria = categoriaParam
                    ? parseInt(categoriaParam)
                    : data.data[0]?.id;
                if (initialCategoria) {
                    setActiveCategoriaId(initialCategoria);
                    const cat = data.data.find((c: Categoria) => c.id === initialCategoria);
                    if (cat) setActiveCategoriaNome(cat.nome);
                }
            }
        } catch (error) {
            console.error('Erro ao buscar categorias:', error);
        } finally {
            setLoading(false);
        }
    }, [categoriaParam]);

    const fetchPratos = useCallback(async (categoriaId: number) => {
        setLoadingPratos(true);
        try {
            const response = await fetch(`/api/menu/${categoriaId}`);
            const data = await response.json();
            if (data.success) {
                setPratos(data.data);
            }
        } catch (error) {
            console.error('Erro ao buscar pratos:', error);
        } finally {
            setLoadingPratos(false);
        }
    }, []);

    useEffect(() => {
        fetchCategorias();
    }, [fetchCategorias]);

    useEffect(() => {
        if (activeCategoriaId) {
            fetchPratos(activeCategoriaId);
        }
    }, [activeCategoriaId, fetchPratos]);

    const handleCategoriaClick = (categoriaId: number) => {
        setActiveCategoriaId(categoriaId);
        const cat = categorias.find(c => c.id === categoriaId);
        if (cat) setActiveCategoriaNome(cat.nome);
        router.push(`/menu?categoria=${categoriaId}`, { scroll: false });
    };

    const isBrunchCategory = activeCategoriaNome.toLowerCase().includes('brunch');

    const handlePratoClick = (prato: Prato, e: React.MouseEvent) => {
        e.stopPropagation();

        if (isBrunchCategory && prato.configuracao) {
            router.push(`/produto/${prato.id}`);
        } else {
            handleAddToCart(prato);
        }
    };

    const handleAddToCart = (prato: Prato, showSuggestions = true) => {
        addItem({
            id: prato.id.toString(),
            name: prato.nome,
            price: prato.preco,
            quantity: 1,
            image: prato.imagem || '/menus/placeholder.png'
        });

        setAddedItems(prev => new Set(prev).add(prato.id));

        // Mostrar painel de sugestões se habilitado
        if (showSuggestions) {
            setLastAddedDish({ id: prato.id, nome: prato.nome });
            setIsSuggestionsPanelOpen(true);
        }

        setTimeout(() => {
            setAddedItems(prev => {
                const next = new Set(prev);
                next.delete(prato.id);
                return next;
            });
        }, 2000);
    };

    // Abrir modal de detalhes
    const handleOpenDetails = (prato: Prato) => {
        setSelectedDish({
            id: prato.id,
            nome: prato.nome,
            descricao: prato.descricao,
            preco: prato.preco,
            imagem: prato.imagem,
            ingredientes_principais: prato.ingredientes_principais,
            alergenios: prato.alergenios,
            tags_dieteticas: prato.tags_dieteticas,
            bebida_sugerida: prato.bebida_sugerida,
            tempo_preparacao_min: prato.tempo_preparacao_min,
            calorias: prato.calorias,
            destaque: prato.destaque,
        });
        setIsDetailModalOpen(true);
    };

    // Adicionar do modal de detalhes
    const handleAddFromDetails = (dish: DishDetails) => {
        const prato = pratos.find(p => p.id === dish.id);
        if (prato) {
            handleAddToCart(prato, true);
        }
    };

    // Adicionar sugestão
    const handleAddSuggestion = (item: SuggestionItem) => {
        addItem({
            id: item.id.toString(),
            name: item.nome,
            price: item.preco,
            quantity: 1,
            image: item.imagem || '/menus/placeholder.png'
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full border-4 border-[#D4A03A]/20 border-t-[#D4A03A] animate-spin mx-auto" />
                    <p className="text-white/50 font-medium animate-pulse">A carregar menu...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen text-white">
            {/* Header - Glass Effect */}
            <header className="header-glass sticky top-0 z-50">
                <div className="px-5 pt-4 pb-3 safe-area-top">
                    {/* Top Bar */}
                    <div className="flex items-center justify-between mb-5">
                        <button
                            onClick={() => router.back()}
                            className="btn-icon"
                            aria-label="Voltar"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>

                        {/* Logo/Title */}
                        <h1 className="text-2xl font-bold tracking-tight">
                            <span className="text-gradient-gold">Menu</span>
                        </h1>

                        {/* Cart Button */}
                        <button
                            onClick={() => router.push('/cart')}
                            className="btn-icon-gold relative"
                            aria-label="Ver carrinho"
                        >
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="9" cy="21" r="1" />
                                <circle cx="20" cy="21" r="1" />
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                            </svg>
                            {cartItemCount > 0 && (
                                <span className="badge-count absolute -top-2 -right-2">
                                    {cartItemCount}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Category Pills */}
                    <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-3 -mx-5 px-5">
                        {categorias.map((cat, index) => (
                            <button
                                key={cat.id}
                                onClick={() => handleCategoriaClick(cat.id)}
                                className={`category-pill animate-fade-in stagger-${Math.min(index + 1, 8)} ${activeCategoriaId === cat.id ? 'category-pill-active' : ''
                                    }`}
                            >
                                <span>{cat.nome}</span>
                                <span className="category-count">{cat.total_pratos}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="px-5 py-6 pb-32 max-w-7xl mx-auto">
                {loadingPratos ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden animate-pulse">
                                <div className="aspect-[16/10] md:aspect-[16/9] bg-white/5" />
                                <div className="p-4 space-y-2">
                                    <div className="h-4 bg-white/10 rounded w-3/4" />
                                    <div className="h-3 bg-white/5 rounded w-full" />
                                    <div className="h-9 bg-white/10 rounded-xl w-full mt-3" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {pratos.map((prato, index) => {
                            const isAdded = addedItems.has(prato.id);
                            const showPersonalize = isBrunchCategory && prato.configuracao;

                            return (
                                <div
                                    key={prato.id}
                                    className={`bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all hover:border-white/20 hover:bg-white/[0.07] animate-fade-in-up stagger-${Math.min(index + 1, 8)} ${isAdded ? 'ring-2 ring-emerald-500/50' : ''
                                        } group`}
                                    style={{ opacity: 0 }}
                                >
                                    {/* Image - Clicável para ver detalhes */}
                                    {prato.imagem && (
                                        <div 
                                            className="relative w-full aspect-[16/10] md:aspect-[16/9] overflow-hidden cursor-pointer"
                                            onClick={() => handleOpenDetails(prato)}
                                        >
                                            <Image
                                                src={prato.imagem}
                                                alt={prato.nome}
                                                fill
                                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                priority={index < 4}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                            
                                            {/* Destaque Badge */}
                                            {prato.destaque && (
                                                <div className="absolute top-2 left-2 px-2 py-1 bg-[#D4A03A] text-black text-xs font-bold rounded-full flex items-center gap-1 shadow-lg">
                                                    <span>⭐</span>
                                                    <span>Chef</span>
                                                </div>
                                            )}

                                            {/* Tags dietéticas */}
                                            {prato.tags_dieteticas && prato.tags_dieteticas.length > 0 && (
                                                <div className="absolute top-2 right-2 flex gap-1">
                                                    {prato.tags_dieteticas.slice(0, 2).map((tag) => (
                                                        <span 
                                                            key={tag} 
                                                            className="w-6 h-6 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-xs"
                                                            title={tag}
                                                        >
                                                            {tag === 'vegetariano' && '🥬'}
                                                            {tag === 'vegan' && '🌱'}
                                                            {tag === 'sem_gluten' && '🌾'}
                                                            {tag === 'picante' && '🌶️'}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Botão Ver Mais */}
                                            <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white font-medium">
                                                    Ver detalhes
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    {/* Content */}
                                    <div className="p-4">
                                        <div className="flex justify-between items-start gap-2 mb-1.5">
                                            <h3 
                                                className="font-bold text-white text-sm md:text-base leading-tight flex-1 cursor-pointer hover:text-[#D4A03A] transition-colors"
                                                onClick={() => handleOpenDetails(prato)}
                                            >
                                                {prato.nome}
                                            </h3>
                                            <span className="text-[#D4A03A] font-bold text-sm md:text-base whitespace-nowrap">
                                                €{prato.preco.toFixed(2)}
                                            </span>
                                        </div>

                                        {prato.descricao && (
                                            <p className="text-white/50 text-xs md:text-sm line-clamp-2 mb-3">
                                                {prato.descricao}
                                            </p>
                                        )}

                                        {/* Meta Info */}
                                        {(prato.tempo_preparacao_min || prato.alergenios?.length) && (
                                            <div className="flex items-center gap-3 text-xs text-white/40 mb-3">
                                                {prato.tempo_preparacao_min && (
                                                    <span className="flex items-center gap-1">
                                                        ⏱️ ~{prato.tempo_preparacao_min}min
                                                    </span>
                                                )}
                                                {prato.alergenios && prato.alergenios.length > 0 && (
                                                    <span className="flex items-center gap-1 text-amber-400/70">
                                                        ⚠️ {prato.alergenios.length} alerg.
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        {/* Action Buttons */}
                                        <div className="flex gap-2">
                                            <button
                                                onClick={(e) => handlePratoClick(prato, e)}
                                                className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${isAdded
                                                        ? 'bg-emerald-500 text-white'
                                                        : 'bg-[#D4A03A] text-black hover:bg-[#E5B84A]'
                                                    }`}
                                            >
                                                {isAdded ? (
                                                    <>
                                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                            <polyline points="20 6 9 17 4 12" />
                                                        </svg>
                                                        Adicionado!
                                                    </>
                                                ) : showPersonalize ? (
                                                    <>
                                                        Personalizar
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                                        </svg>
                                                    </>
                                                ) : (
                                                    <>
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <line x1="12" y1="5" x2="12" y2="19" />
                                                            <line x1="5" y1="12" x2="19" y2="12" />
                                                        </svg>
                                                        Adicionar
                                                    </>
                                                )}
                                            </button>
                                            
                                            {/* Botão Ver Detalhes */}
                                            <button
                                                onClick={() => handleOpenDetails(prato)}
                                                className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center transition-colors"
                                                title="Ver detalhes"
                                            >
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/60">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <line x1="12" y1="16" x2="12" y2="12" />
                                                    <line x1="12" y1="8" x2="12.01" y2="8" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {pratos.length === 0 && !loadingPratos && (
                            <div className="col-span-full text-center py-16 animate-fade-in">
                                <div className="text-6xl mb-4">🍽️</div>
                                <p className="text-white/50 text-lg">Nenhum prato encontrado</p>
                                <p className="text-white/30 text-sm mt-2">Selecione outra categoria</p>
                            </div>
                        )}
                    </div>
                )}
            </main>

            {/* Category Bottom Nav - Fixed para fácil acesso mobile */}
            <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-t border-white/10 safe-area-bottom">
                <div className="px-5 py-3">
                    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                        {categorias.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => handleCategoriaClick(cat.id)}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap transition-all text-sm ${activeCategoriaId === cat.id
                                        ? 'bg-[#D4A03A] text-black font-semibold shadow-lg shadow-[#D4A03A]/30'
                                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                                    }`}
                            >
                                <span>{cat.nome}</span>
                                <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeCategoriaId === cat.id
                                        ? 'bg-black/20'
                                        : 'bg-white/10'
                                    }`}>
                                    {cat.total_pratos}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Floating Cart Button */}
            {cartItemCount > 0 && (
                <div className="fixed bottom-20 left-5 right-5 z-50 animate-slide-in-up">
                    <button
                        onClick={() => router.push('/cart')}
                        className="fab-cart w-full animate-pulse-gold"
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        <span>Ver Pedido</span>
                        <span className="fab-cart-badge">
                            {cartItemCount} {cartItemCount === 1 ? 'item' : 'itens'}
                        </span>
                    </button>
                </div>
            )}

            {/* Modal de Detalhes do Prato */}
            <DishDetailModal
                dish={selectedDish}
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                onAddToCart={handleAddFromDetails}
            />

            {/* Painel de Sugestões */}
            {lastAddedDish && (
                <SuggestionsPanel
                    pratoId={lastAddedDish.id}
                    pratoNome={lastAddedDish.nome}
                    isOpen={isSuggestionsPanelOpen}
                    onClose={() => {
                        setIsSuggestionsPanelOpen(false);
                        setLastAddedDish(null);
                    }}
                    onAddSuggestion={handleAddSuggestion}
                />
            )}
        </div>
    );
}

export default function MenuPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full border-4 border-[#D4A03A]/20 border-t-[#D4A03A] animate-spin mx-auto" />
                    <p className="text-white/50 font-medium animate-pulse">A carregar menu...</p>
                </div>
            </div>
        }>
            <MenuContent />
        </Suspense>
    );
}
