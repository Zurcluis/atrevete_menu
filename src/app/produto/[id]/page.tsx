'use client';

import { useState, useEffect, use } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';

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

    // Load existing data if editing
    useEffect(() => {
        if (editId && items.length > 0) {
            const item = items.find(i => i.cartItemId === editId);
            if (item && item.selectedOptions) {
                // Reconstruct selections from selectedOptions
                const newSelections: Record<string, string[]> = {};
                item.selectedOptions.forEach(opt => {
                    if (!newSelections[opt.stepId]) {
                        newSelections[opt.stepId] = [];
                    }
                    newSelections[opt.stepId].push(opt.choiceId);
                });
                setSelections(newSelections);

                // Load notes if present (either in notes field or as a special option)
                if (item.notes) {
                    setNotes(item.notes);
                } else {
                    // Check for note in selectedOptions (legacy way if any)
                    const noteOption = item.selectedOptions.find(o => o.stepId === 'notes');
                    if (noteOption) {
                        setNotes(noteOption.choiceName);
                    }
                }
            }
        }
    }, [editId, items]);

    // Filter steps based on conditions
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

        // Redirect to cart to review order
        router.push('/cart');
    };

    // --- VISUAL ASSEMBLY LOGIC ---
    const getPreviewImage = () => {
        if (!product || !product.nome.toLowerCase().includes('atreve-te')) return null;
        if (!currentStep) return '/menus/atrevete_a_escolher/inicio.png';

        const stepId = currentStep.id;

        // Helper to check if current step has a selection
        const hasSelection = (sId: string) => {
            return selections[sId] && selections[sId].length > 0;
        };

        // Step 1: Sumo
        // If current is Sumo, show Sumo image ONLY if selected, else show start image
        if (stepId === 'step_sumo') {
            return hasSelection('step_sumo') ? '/menus/atrevete_a_escolher/sumo.jpg' : '/menus/atrevete_a_escolher/inicio.png';
        }

        // Step 2: Prato Principal (Opção A/B/C/D)
        // If current is Principal, show Sumo image (previous state)
        if (stepId === 'step_principal') {
            return '/menus/atrevete_a_escolher/sumo.jpg';
        }

        // Step 3: Pão
        // If current is Pão, show Pão image if selected, else show Sumo image (previous state)
        if (stepId === 'step_pao') {
            return hasSelection('step_pao') ? '/menus/atrevete_a_escolher/pao.jpg' : '/menus/atrevete_a_escolher/sumo.jpg';
        }

        // Step 4: Panquecas (Topping)
        // If current is Topping, show Topping image if selected, else show Pão image (previous state)
        if (stepId === 'step_panqueca_topping') {
            return hasSelection('step_panqueca_topping') ? '/menus/atrevete_a_escolher/panqueca.png' : '/menus/atrevete_a_escolher/pao.jpg';
        }

        // Step 5: Panquecas (Fruta)
        // If current is Fruta, show Fruta image if selected, else show Topping image (previous state)
        if (stepId === 'step_panqueca_fruta') {
            return hasSelection('step_panqueca_fruta') ? '/menus/atrevete_a_escolher/fruta.jpg' : '/menus/atrevete_a_escolher/panqueca.png';
        }

        // Step 6: Iogurte
        // If current is Iogurte, show Iogurte image if selected, else show Fruta image (previous state)
        if (stepId === 'step_iogurte') {
            return hasSelection('step_iogurte') ? '/menus/atrevete_a_escolher/iogurte.png' : '/menus/atrevete_a_escolher/fruta.jpg';
        }

        // Step 7: Bebida Quente (Final)
        // If current is Bebida, show Complete image if selected, else show Iogurte image (previous state)
        if (stepId === 'step_bebida') {
            return hasSelection('step_bebida') ? '/menus/atrevete_a_escolher/completo.jpg' : '/menus/atrevete_a_escolher/iogurte.png';
        }

        return '/menus/atrevete_a_escolher/inicio.png';
    };

    const previewImage = getPreviewImage();

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B2C]"></div>
            </div>
        );
    }

    if (!product) return <div>Produto não encontrado</div>;

    // If no configuration, just show simple add to cart
    if (!product.configuracao || visibleSteps.length === 0) {
        return (
            <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center justify-center space-y-6">
                <h1 className="text-3xl font-bold">{product.nome}</h1>
                <p className="text-white/60">{product.descricao}</p>
                <p className="text-2xl font-bold text-[#FF6B2C]">{product.preco.toFixed(2)}€</p>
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
                    className="bg-[#FF6B2C] px-8 py-3 rounded-full font-bold"
                >
                    Adicionar ao Pedido
                </button>
                <button onClick={() => router.back()} className="text-white/40">Cancelar</button>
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

    const handleRestart = () => {
        if (confirm('Tens a certeza que queres recomeçar? O teu progresso atual será perdido.')) {
            router.push('/select-table');
        }
    };

    return (
        <div className="min-h-screen bg-black text-white pb-24 flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-white/10 bg-black/80 backdrop-blur-xl sticky top-0 z-50">
                <div className="flex items-center justify-between mb-4">
                    <button onClick={handleBack} className="text-white/60 hover:text-white">
                        ← Voltar
                    </button>
                    <button
                        onClick={handleRestart}
                        className="text-xs text-white/40 hover:text-white border border-white/10 rounded-full px-3 py-1"
                    >
                        Recomeçar
                    </button>
                </div>
                <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-white/40 text-sm">
                        Passo {currentStepIndex + 1} de {visibleSteps.length}
                    </span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#FF6B2C] transition-all duration-300"
                        style={{ width: `${((currentStepIndex + 1) / visibleSteps.length) * 100}%` }}
                    />
                </div>
            </div>

            {/* Content */}
            <main className="flex-1 p-6 max-w-2xl mx-auto w-full">
                <div className="space-y-6 animate-fadeIn">
                    {/* Visual Assembly Image */}
                    {product.nome.toLowerCase().includes('atreve-te') && previewImage && (
                        <div className="relative aspect-video bg-white/5 rounded-2xl overflow-hidden border border-white/10 mb-6">
                            <img
                                src={previewImage}
                                alt="Preview"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold">{currentStep.title}</h1>
                        {currentStep.description && (
                            <p className="text-white/60 text-lg">{currentStep.description}</p>
                        )}
                    </div>

                    {currentStep.type === 'info' ? (
                        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                            <p className="text-center text-white/80">Este item está incluído no seu menu.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {currentStep.options?.map((option) => {
                                const isSelected = selections[currentStep.id]?.includes(option.id);
                                return (
                                    <button
                                        key={option.id}
                                        onClick={() => handleOptionSelect(option.id, currentStep.type as 'single' | 'multiple')}
                                        className={`w-full p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${isSelected
                                            ? 'bg-[#FF6B2C]/20 border-[#FF6B2C] text-white'
                                            : 'bg-white/5 border-white/5 hover:bg-white/10 text-white/60'
                                            }`}
                                    >
                                        <div className="text-left">
                                            <span className={`font-medium ${isSelected ? 'text-white' : 'text-white/80'}`}>
                                                {option.name}
                                            </span>
                                            {option.description && (
                                                <p className="text-sm text-white/40 mt-1">{option.description}</p>
                                            )}
                                        </div>
                                        {option.price_extra ? (
                                            <span className="text-[#FF6B2C] font-bold">+{option.price_extra.toFixed(2)}€</span>
                                        ) : (
                                            isSelected && <span className="text-[#FF6B2C]">✓</span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Notes Field (Only on last step) */}
                    {isLastStep && (
                        <div className="mt-8 pt-6 border-t border-white/10">
                            <label className="block text-sm font-medium text-white/60 mb-2">
                                Notas ou pedidos especiais
                            </label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Ex: Sem gelo, molho à parte..."
                                className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 focus:border-[#FF6B2C] focus:outline-none transition-all resize-none h-32"
                            />
                        </div>
                    )}
                </div>
            </main>

            {/* Footer */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-black/90 backdrop-blur-xl border-t border-white/10">
                <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                        <span className="text-white/40 text-sm">Total estimado</span>
                        <span className="text-2xl font-bold text-[#FF6B2C]">{totalPrice.toFixed(2)}€</span>
                    </div>
                    <button
                        onClick={handleNext}
                        disabled={!isStepValid()}
                        className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all ${isStepValid()
                            ? 'bg-[#FF6B2C] hover:bg-[#FF5722] text-white shadow-lg shadow-[#FF6B2C]/20'
                            : 'bg-white/10 text-white/20 cursor-not-allowed'
                            }`}
                    >
                        {isLastStep ? 'Finalizar Pedido' : 'Próximo Passo →'}
                    </button>
                </div>
            </div>
        </div>
    );
}
