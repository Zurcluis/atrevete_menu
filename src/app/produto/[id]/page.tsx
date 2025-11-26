'use client';

import { useState, useEffect, use } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';
import Image from 'next/image';

interface Option {
    id: string;
    name: string;
    description?: string;
    price_extra?: number;
}

interface Step {
    id: string;
    title: string;
    type: 'single' | 'multiple' | 'info';
    description?: string;
    required?: boolean;
    options?: Option[];
    condition?: {
        stepId: string;
        values: string[];
    };
}

interface ProductConfig {
    steps: Step[];
}

interface Product {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string | null;
    configuracao: ProductConfig | null;
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const searchParams = useSearchParams();
    const editId = searchParams.get('editId');

    const { addItem, updateItem, items } = useCartStore();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [selections, setSelections] = useState<Record<string, string[]>>({});
    const [totalPrice, setTotalPrice] = useState(0);
    const [notes, setNotes] = useState('');

    useEffect(() => {
        async function fetchProduct() {
            try {
                const res = await fetch(`/api/produto/${id}`);
                const data = await res.json();
                if (data.success) {
                    setProduct(data.data);
                    setTotalPrice(data.data.preco);
                }
            } catch (error) {
                console.error('Erro ao carregar produto:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchProduct();
    }, [id]);

    useEffect(() => {
        if (editId && items.length > 0) {
            const item = items.find(i => i.cartItemId === editId);
            if (item && item.selectedOptions) {
                const newSelections: Record<string, string[]> = {};
                item.selectedOptions.forEach(opt => {
                    if (!newSelections[opt.stepId]) {
                        newSelections[opt.stepId] = [];
                    }
                    newSelections[opt.stepId].push(opt.choiceId);
                });
                setSelections(newSelections);

                if (item.notes) {
                    setNotes(item.notes);
                } else {
                    const noteOption = item.selectedOptions.find(o => o.stepId === 'notes');
                    if (noteOption) {
                        setNotes(noteOption.choiceName);
                    }
                }
            }
        }
    }, [editId, items]);

    const visibleSteps = product?.configuracao?.steps.filter((step) => {
        if (!step.condition) return true;
        const previousSelection = selections[step.condition.stepId];
        if (!previousSelection) return false;
        return step.condition.values.some((val) => previousSelection.includes(val));
    }) || [];

    const currentStep = visibleSteps[currentStepIndex];

    const handleOptionSelect = (optionId: string, type: 'single' | 'multiple') => {
        if (!currentStep) return;

        setSelections((prev) => {
            const current = prev[currentStep.id] || [];
            let newSelection: string[];

            if (type === 'single') {
                newSelection = [optionId];
            } else {
                if (current.includes(optionId)) {
                    newSelection = current.filter((id) => id !== optionId);
                } else {
                    newSelection = [...current, optionId];
                }
            }

            return { ...prev, [currentStep.id]: newSelection };
        });
    };

    const calculateTotal = () => {
        if (!product) return 0;
        let total = product.preco;

        Object.entries(selections).forEach(([stepId, selectedIds]) => {
            const step = product.configuracao?.steps.find((s) => s.id === stepId);
            if (step && step.options) {
                selectedIds.forEach((optId) => {
                    const option = step.options?.find((o) => o.id === optId);
                    if (option?.price_extra) {
                        total += option.price_extra;
                    }
                });
            }
        });

        return total;
    };

    useEffect(() => {
        setTotalPrice(calculateTotal());
    }, [selections, product]);

    const handleNext = () => {
        if (currentStepIndex < visibleSteps.length - 1) {
            setCurrentStepIndex((prev) => prev + 1);
        } else {
            handleAddToCart();
        }
    };

    const handleBack = () => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex((prev) => prev - 1);
        } else {
            router.back();
        }
    };

    const handleAddToCart = () => {
        if (!product) return;

        const selectedOptions = Object.entries(selections).flatMap(([stepId, selectedIds]) => {
            const step = product.configuracao?.steps.find((s) => s.id === stepId);
            if (!step || !step.options) return [];

            return selectedIds.map(optId => {
                const option = step.options!.find(o => o.id === optId);
                return {
                    stepId: step.id,
                    stepTitle: step.title,
                    choiceId: option!.id,
                    choiceName: option!.name,
                    priceExtra: option!.price_extra || 0
                };
            });
        });

        const cartItemData = {
            id: product.id.toString(),
            name: product.nome,
            price: totalPrice,
            quantity: 1,
            image: product.imagem || '/menus/placeholder.png',
            selectedOptions,
            notes: notes
        };

        if (editId) {
            updateItem(editId, cartItemData);
        } else {
            addItem(cartItemData);
        }

        router.push('/cart');
    };

    const getPreviewImage = () => {
        if (!product || !product.nome.toLowerCase().includes('atreve-te')) return null;
        if (!currentStep) return '/menus/atrevete_a_escolher/inicio.png';

        const stepId = currentStep.id;
        const hasSelection = (sId: string) => {
            return selections[sId] && selections[sId].length > 0;
        };

        if (stepId === 'step_sumo') {
            return hasSelection('step_sumo') ? '/menus/atrevete_a_escolher/sumo.jpg' : '/menus/atrevete_a_escolher/inicio.png';
        }
        if (stepId === 'step_principal') {
            return '/menus/atrevete_a_escolher/sumo.jpg';
        }
        if (stepId === 'step_pao') {
            return hasSelection('step_pao') ? '/menus/atrevete_a_escolher/pao.jpg' : '/menus/atrevete_a_escolher/sumo.jpg';
        }
        if (stepId === 'step_panqueca_topping') {
            return hasSelection('step_panqueca_topping') ? '/menus/atrevete_a_escolher/panqueca.png' : '/menus/atrevete_a_escolher/pao.jpg';
        }
        if (stepId === 'step_panqueca_fruta') {
            return hasSelection('step_panqueca_fruta') ? '/menus/atrevete_a_escolher/fruta.jpg' : '/menus/atrevete_a_escolher/panqueca.png';
        }
        if (stepId === 'step_iogurte') {
            return hasSelection('step_iogurte') ? '/menus/atrevete_a_escolher/iogurte.png' : '/menus/atrevete_a_escolher/fruta.jpg';
        }
        if (stepId === 'step_bebida') {
            return hasSelection('step_bebida') ? '/menus/atrevete_a_escolher/completo.jpg' : '/menus/atrevete_a_escolher/iogurte.png';
        }

        return '/menus/atrevete_a_escolher/inicio.png';
    };

    const previewImage = getPreviewImage();

    const handleRestart = () => {
        if (confirm('Tens a certeza que queres recomeçar? O teu progresso atual será perdido.')) {
            router.push('/select-table');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full border-4 border-[#D4A03A]/20 border-t-[#D4A03A] animate-spin mx-auto" />
                    <p className="text-white/50 font-medium animate-pulse">A carregar...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-6">
                <div className="text-center space-y-4 animate-fade-in-up">
                    <span className="text-6xl">🍽️</span>
                    <p className="text-white/60 text-lg">Produto não encontrado</p>
                    <button onClick={() => router.back()} className="btn-gold-outline px-6 py-3">
                        Voltar
                    </button>
                </div>
            </div>
        );
    }

    if (!product.configuracao || visibleSteps.length === 0) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] text-white p-6 flex flex-col items-center justify-center">
                <div className="max-w-md w-full space-y-6 animate-fade-in-up">
                    {product.imagem && (
                        <div className="glass-card overflow-hidden aspect-video relative">
                            <Image
                                src={product.imagem}
                                alt={product.nome}
                                fill
                                className="object-cover"
                            />
                        </div>
                    )}
                    <div className="text-center space-y-3">
                        <h1 className="text-3xl font-bold">{product.nome}</h1>
                        <p className="text-white/60">{product.descricao}</p>
                        <p className="text-3xl font-bold text-gradient-gold">€{product.preco.toFixed(2)}</p>
                    </div>
                    <button
                        onClick={() => {
                            addItem({
                                id: product.id.toString(),
                                name: product.nome,
                                price: product.preco,
                                quantity: 1,
                                image: product.imagem || '/menus/placeholder.png'
                            });
                            router.push('/cart');
                        }}
                        className="btn-gold w-full py-5 text-lg"
                    >
                        Adicionar ao Pedido
                    </button>
                    <button onClick={() => router.back()} className="w-full py-3 text-white/40 hover:text-white transition-colors">
                        Cancelar
                    </button>
                </div>
            </div>
        );
    }

    const isStepValid = () => {
        if (!currentStep) return true;
        if (currentStep.type === 'info') return true;
        if (currentStep.required) {
            const selected = selections[currentStep.id];
            return selected && selected.length > 0;
        }
        return true;
    };

    const isLastStep = currentStepIndex === visibleSteps.length - 1;
    const progressPercent = ((currentStepIndex + 1) / visibleSteps.length) * 100;

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white pb-32 flex flex-col">
            {/* Header */}
            <header className="header-glass sticky top-0 z-50 safe-area-top">
                <div className="px-5 py-4">
                    <div className="flex items-center justify-between mb-4">
                        <button 
                            onClick={handleBack} 
                            className="btn-icon"
                            aria-label="Voltar"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 18l-6-6 6-6"/>
                            </svg>
                        </button>
                        <button
                            onClick={handleRestart}
                            className="btn-glass px-4 py-2 text-sm"
                        >
                            Recomeçar
                        </button>
                    </div>
                    
                    {/* Progress */}
                    <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-white/50 text-sm uppercase tracking-wider">
                            Passo {currentStepIndex + 1} de {visibleSteps.length}
                        </span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full transition-all duration-500 ease-out"
                            style={{ 
                                width: `${progressPercent}%`,
                                background: 'linear-gradient(90deg, #D4A03A 0%, #E8B84A 100%)'
                            }}
                        />
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="flex-1 px-5 py-6 max-w-2xl mx-auto w-full">
                <div className="space-y-6 animate-fade-in-up" style={{ opacity: 0 }}>
                    {/* Visual Preview Image */}
                    {product.nome.toLowerCase().includes('atreve-te') && previewImage && (
                        <div className="glass-card overflow-hidden aspect-video relative">
                            <Image
                                src={previewImage}
                                alt="Preview"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    )}

                    {/* Step Title */}
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold text-gradient-gold">{currentStep.title}</h1>
                        {currentStep.description && (
                            <p className="text-white/50 text-lg">{currentStep.description}</p>
                        )}
                    </div>

                    {/* Options */}
                    {currentStep.type === 'info' ? (
                        <div className="glass-card p-6">
                            <p className="text-center text-white/70">Este item está incluído no teu menu.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {currentStep.options?.map((option, index) => {
                                const isSelected = selections[currentStep.id]?.includes(option.id);
                                return (
                                    <button
                                        key={option.id}
                                        onClick={() => handleOptionSelect(option.id, currentStep.type as 'single' | 'multiple')}
                                        className={`w-full p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group animate-fade-in-up ${
                                            isSelected
                                                ? 'glass-card-gold border-[#D4A03A]/50'
                                                : 'glass-card border-transparent hover:border-white/10'
                                        }`}
                                        style={{ animationDelay: `${index * 50}ms`, opacity: 0 }}
                                    >
                                        <div className="text-left">
                                            <span className={`font-semibold text-lg ${isSelected ? 'text-white' : 'text-white/80'}`}>
                                                {option.name}
                                            </span>
                                            {option.description && (
                                                <p className="text-sm text-white/40 mt-1">{option.description}</p>
                                            )}
                                            {!option.price_extra && (
                                                <span className="text-xs text-white/40 mt-1 block">Incluído no menu</span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {option.price_extra ? (
                                                <span className="text-[#D4A03A] font-bold">+€{option.price_extra.toFixed(2)}</span>
                                            ) : null}
                                            {isSelected && (
                                                <div className="w-7 h-7 rounded-full bg-[#D4A03A] flex items-center justify-center">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                        <polyline points="20 6 9 17 4 12"/>
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Notes Field (Last Step) */}
                    {isLastStep && (
                        <div className="pt-6 border-t border-white/10 animate-fade-in" style={{ animationDelay: '200ms', opacity: 0 }}>
                            <label className="block text-sm font-semibold text-white/50 mb-3 uppercase tracking-wider">
                                Notas ou pedidos especiais
                            </label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Ex: Sem gelo, molho à parte..."
                                className="input-glass w-full h-28 resize-none"
                            />
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <div className="fixed bottom-0 left-0 right-0 glass-panel p-5 z-50 safe-area-bottom">
                <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                        <span className="text-white/50 text-sm font-medium">Total estimado</span>
                        <span className="text-3xl font-bold text-gradient-gold">€{totalPrice.toFixed(2)}</span>
                    </div>
                    <button
                        onClick={handleNext}
                        disabled={!isStepValid()}
                        className={`px-8 py-5 rounded-2xl font-bold text-lg transition-all flex items-center gap-2 ${
                            isStepValid()
                                ? 'btn-gold'
                                : 'bg-white/10 text-white/30 cursor-not-allowed'
                        }`}
                    >
                        {isLastStep ? 'Finalizar' : 'Próximo Passo'}
                        {!isLastStep && (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7"/>
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
