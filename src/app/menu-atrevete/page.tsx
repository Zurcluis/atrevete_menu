'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useStore } from '@/store/store';
import { useCartStore } from '@/store/cart-store';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { MenuPreview } from '@/components/MenuPreview';
import clsx from 'clsx';
import { Ingredient } from '@/types';

type OpcaoPrincipal = 'A' | 'B' | 'C' | 'D';

const OPCOES_PRINCIPAIS = [
    {
        id: 'A' as const,
        label: 'Opção A',
        items: ['Pão à escolha', 'Filadélfia', 'Ovos mexidos', 'Alface', 'Tomate cherry']
    },
    {
        id: 'B' as const,
        label: 'Opção B',
        items: ['Torrada a três sabores', 'Pão à escolha']
    },
    {
        id: 'C' as const,
        label: 'Opção C',
        items: ['Pão à escolha', 'Ovos mexidos', 'Guacamole']
    },
    {
        id: 'D' as const,
        label: 'Opção D',
        items: ['Pão à escolha', 'Bacon', 'Ovos mexidos']
    },
];

const PAES = [
    { id: 'pao_chapata', nome: 'Chapata' },
    { id: 'pao_cereais', nome: 'Cereais' },
    { id: 'pao_centeio', nome: 'Centeio com Amêndoa' },
    { id: 'pao_noz', nome: 'Noz' },
    { id: 'pao_beterraba', nome: 'Beterraba' },
];

const BEBIDAS_QUENTES = [
    { id: 'bebida_cafe', nome: 'Café' },
    { id: 'bebida_abatanado', nome: 'Abatanado' },
    { id: 'bebida_cha', nome: 'Chá' },
    { id: 'bebida_cevada', nome: 'Cevada' },
    { id: 'bebida_leite_choc', nome: 'Leite com Chocolate' },
    { id: 'bebida_meia_leite', nome: 'Meia de Leite' },
    { id: 'bebida_galao', nome: 'Galão' },
];

function MenuAtreveteContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const editId = searchParams.get('editId');

    const { ingredients } = useStore();
    const { addItem, updateItem, items } = useCartStore();

    const [currentStep, setCurrentStep] = useState(1);
    const [opcaoPrincipal, setOpcaoPrincipal] = useState<OpcaoPrincipal | null>(null);
    const [tipoPao, setTipoPao] = useState<string | null>(null);
    const [topping, setTopping] = useState<string | null>(null);
    const [fruta, setFruta] = useState<string | null>(null);
    const [bebidaQuente, setBebidaQuente] = useState<string | null>(null);
    const [notas, setNotas] = useState('');

    // State to track if user clicked the Sumo card
    const [showSumoDetails, setShowSumoDetails] = useState(false);

    // Load existing data if editing
    useEffect(() => {
        if (editId) {
            const item = items.find(i => i.cartItemId === editId);

            if (item && item.menuConfig) {
                if (item.menuConfig.opcaoPrincipal) setOpcaoPrincipal(item.menuConfig.opcaoPrincipal as OpcaoPrincipal);
                if (item.menuConfig.tipoPao) setTipoPao(item.menuConfig.tipoPao);
                if (item.menuConfig.topping) setTopping(item.menuConfig.topping);
                if (item.menuConfig.fruta) setFruta(item.menuConfig.fruta);
                if (item.menuConfig.bebidaQuente) setBebidaQuente(item.menuConfig.bebidaQuente);
                if (item.notes) setNotas(item.notes);
            }
        }
    }, [editId, items]);

    const toppings = ingredients.filter((i: Ingredient) => i.tipo === 'topping' && i.id.startsWith('topping_'));
    const frutas = ingredients.filter((i: Ingredient) => i.id.startsWith('fruta_'));

    const getTotalSteps = () => 8;

    const handleNext = () => {
        if (currentStep < getTotalSteps()) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
            if (currentStep === 2) setShowSumoDetails(false);
        } else {
            router.back();
        }
    };

    const handleRestart = () => {
        if (confirm('Tens a certeza que queres recomeçar? A tua seleção atual será perdida.')) {
            setCurrentStep(1);
            setOpcaoPrincipal(null);
            setTipoPao(null);
            setTopping(null);
            setFruta(null);
            setBebidaQuente(null);
            setShowSumoDetails(false);
            setNotas('');
        }
    };

    const handleFinish = () => {
        if (!opcaoPrincipal || !tipoPao || !topping || !fruta || !bebidaQuente) {
            alert('Por favor complete todas as escolhas antes de finalizar.');
            return;
        }

        const opcaoEscolhida = OPCOES_PRINCIPAIS.find(o => o.id === opcaoPrincipal);
        const paoNome = PAES.find(p => p.id === tipoPao)?.nome || '';
        const toppingNome = toppings.find((t: Ingredient) => t.id === topping)?.nome || '';
        const frutaNome = frutas.find((f: Ingredient) => f.id === fruta)?.nome || '';
        const bebidaNome = BEBIDAS_QUENTES.find(b => b.id === bebidaQuente)?.nome || '';

        // Construct SelectedOptions for Cart Display
        const selectedOptions = [
            { stepId: 'step_sumo', stepTitle: 'Sumo', choiceId: 'sumo_laranja', choiceName: 'Sumo de laranja natural', priceExtra: 0 },
            { stepId: 'step_principal', stepTitle: 'Opção Principal', choiceId: opcaoPrincipal, choiceName: `${opcaoEscolhida?.label} (${paoNome})`, priceExtra: 0 },
            { stepId: 'step_panqueca', stepTitle: 'Panquecas', choiceId: 'panqueca_custom', choiceName: `Panquecas com ${toppingNome} e ${frutaNome}`, priceExtra: 0 },
            { stepId: 'step_iogurte', stepTitle: 'Iogurte', choiceId: 'iogurte_muesli', choiceName: 'Iogurte com muesli, mel e bagas de goji', priceExtra: 0 },
            { stepId: 'step_bebida', stepTitle: 'Bebida Quente', choiceId: bebidaQuente, choiceName: bebidaNome, priceExtra: 0 }
        ];

        const menuConfig = {
            opcaoPrincipal,
            tipoPao,
            topping,
            fruta,
            bebidaQuente
        };

        const cartItemData = {
            id: 'menu_atrevete',
            name: 'Menu Atreve-te a Escolher',
            price: 11.0,
            quantity: 1,
            image: '/menus/atrevete_a_escolher/completo.jpg',
            selectedOptions,
            notes: notas,
            menuConfig
        };

        if (editId) {
            updateItem(editId, cartItemData);
        } else {
            addItem(cartItemData);
        }

        router.push('/cart');
    };

    const canProceed = () => {
        if (currentStep === 1) return true;
        if (currentStep === 2) return opcaoPrincipal !== null;
        if (currentStep === 3) return tipoPao !== null;
        if (currentStep === 4) return topping !== null;
        if (currentStep === 5) return fruta !== null;
        if (currentStep === 6) return true;
        if (currentStep === 7) return bebidaQuente !== null;
        if (currentStep === 8) return true;
        return false;
    };

    const getPreviewImage = () => {
        // Step 1: Sumo
        if (currentStep === 1) {
            return showSumoDetails ? '/menus/atrevete_a_escolher/sumo.jpg' : '/menus/atrevete_a_escolher/sumo.jpg';
        }

        // Step 2: Opção (No Image)
        if (currentStep === 2) {
            return '';
        }

        // Step 3: Pão
        if (currentStep === 3) {
            if (tipoPao) return '/menus/atrevete_a_escolher/pao.jpg';
            return '';
        }

        // Step 4: Topping
        if (currentStep === 4) {
            if (topping) return '/menus/atrevete_a_escolher/panqueca.png';
            return '';
        }

        // Step 5: Fruta
        if (currentStep === 5) {
            if (fruta) return '/menus/atrevete_a_escolher/fruta.jpg';
            return '';
        }

        // Step 6: Iogurte
        if (currentStep === 6) {
            return '/menus/atrevete_a_escolher/iogurte.png';
        }

        // Step 7: Bebida Quente
        if (currentStep === 7) {
            return '/menus/atrevete_a_escolher/completo.jpg';
        }

        // Step 8: Resumo
        if (currentStep === 8) {
            return '/menus/atrevete_a_escolher/completo.jpg';
        }

        return '/menus/atrevete_a_escolher/inicio.png';
    };

    const previewImage = getPreviewImage();

    return (
        <div className="min-h-screen pb-32 pt-4 px-4 flex flex-col lg:flex-row gap-6">
            {/* Left Side: Controls */}
            <div className="flex-1">
                {/* Compact Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <button onClick={handleBack} className="text-[var(--atreve-text-muted)] text-sm hover:text-white transition-colors">← Voltar</button>
                    </div>

                    <h1 className="text-lg font-bold text-gradient text-center">
                        {editId ? 'Editar Menu' : 'Menu Atreve-te'}
                    </h1>

                    <button
                        onClick={handleRestart}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] text-xs text-[var(--atreve-text-muted)] hover:text-white hover:border-[var(--atreve-primary)] transition-all"
                    >
                        <span>🔄</span>
                        <span className="hidden sm:inline">Recomeçar</span>
                    </button>
                </div>

                {/* Progress Bar - Compact */}
                <div className="flex gap-1 mb-4">
                    {Array.from({ length: getTotalSteps() }).map((_, idx) => (
                        <div
                            key={idx}
                            className={clsx(
                                'h-1 flex-1 rounded-full transition-colors',
                                idx + 1 <= currentStep ? 'bg-[var(--atreve-primary)]' : 'bg-[rgba(255,255,255,0.1)]'
                            )}
                        />
                    ))}
                </div>

                {/* Visual Preview (Mobile) - Prominent & Top */}
                <div className="lg:hidden mb-6 sticky top-0 z-40 bg-[#121212]/95 backdrop-blur-sm py-2 -mx-4 px-4 border-b border-white/5">
                    <MenuPreview
                        opcaoPrincipal={opcaoPrincipal}
                        topping={topping}
                        bebidaQuente={bebidaQuente}
                        customImage={previewImage}
                        className="h-48 w-full max-w-[280px] mx-auto shadow-2xl"
                    />
                </div>

                {/* Step 1: Sumo (fixo) */}
                {currentStep === 1 && (
                    <div className="flex flex-col gap-6">
                        <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">1) Sumo de laranja natural</h2>
                        <Card
                            className={clsx("p-6 cursor-pointer transition-all", showSumoDetails ? "border-[var(--atreve-primary)] bg-[rgba(229,154,71,0.1)]" : "")}
                            onClick={() => setShowSumoDetails(true)}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-4xl">🍊</span>
                                <div>
                                    <p className="text-[var(--atreve-text-main)] font-semibold">Incluído no menu</p>
                                    <p className="text-sm text-[var(--atreve-text-muted)]">Sumo de laranja natural fresco</p>
                                    <p className="text-xs text-[var(--atreve-primary)] mt-1">{showSumoDetails ? 'Selecionado' : 'Toque para ver detalhes'}</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}

                {/* Step 2: Opção A/B/C/D */}
                {currentStep === 2 && (
                    <div className="flex flex-col gap-6">
                        <h2 className="text-2xl font-bold text-[var(--atreve-text-main)] mb-4">2) Escolhe 1 opção</h2>
                        <div className="flex flex-col gap-3 mb-6">
                            {OPCOES_PRINCIPAIS.map((opt) => (
                                <button
                                    key={opt.id}
                                    onClick={() => setOpcaoPrincipal(opt.id)}
                                    className={clsx(
                                        'p-4 rounded-xl border text-left transition-all',
                                        opcaoPrincipal === opt.id
                                            ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)] text-[var(--atreve-text-main)]'
                                            : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)] text-[var(--atreve-text-muted)]'
                                    )}
                                >
                                    <div className="font-bold mb-2">{opt.label}</div>
                                    <div className="text-sm space-y-1 text-[var(--atreve-text-muted)]">
                                        {opt.items.map((item, idx) => (
                                            <div key={idx}>• {item}</div>
                                        ))}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 3: Pão */}
                {currentStep === 3 && (
                    <div className="flex flex-col gap-6">
                        <h2 className="text-2xl font-bold text-[var(--atreve-text-main)] mb-4">3) Escolhe o tipo de pão</h2>
                        <div className="grid grid-cols-2 gap-3">
                            {PAES.map((pao) => (
                                <button
                                    key={pao.id}
                                    onClick={() => setTipoPao(pao.id)}
                                    className={clsx(
                                        'p-3 rounded-xl border text-sm transition-all',
                                        tipoPao === pao.id
                                            ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)]'
                                            : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)]'
                                    )}
                                >
                                    {pao.nome}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 4: Panquecas - Topping */}
                {currentStep === 4 && (
                    <div className="flex flex-col gap-6">
                        <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">4) Panquecas - Escolhe 1 topping</h2>
                        <div className="grid grid-cols-2 gap-3">
                            {toppings.map((top: Ingredient) => (
                                <button
                                    key={top.id}
                                    onClick={() => setTopping(top.id)}
                                    className={clsx(
                                        'p-3 rounded-xl border text-sm transition-all',
                                        topping === top.id
                                            ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)]'
                                            : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)]'
                                    )}
                                >
                                    {top.nome}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 5: Panquecas - Fruta */}
                {currentStep === 5 && (
                    <div className="flex flex-col gap-6">
                        <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">5) Panquecas - Escolhe 1 fruta</h2>
                        <div className="grid grid-cols-2 gap-3">
                            {frutas.map((fr: Ingredient) => (
                                <button
                                    key={fr.id}
                                    onClick={() => setFruta(fr.id)}
                                    className={clsx(
                                        'p-3 rounded-xl border text-sm transition-all',
                                        fruta === fr.id
                                            ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)]'
                                            : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)]'
                                    )}
                                >
                                    {fr.nome}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 6: Iogurte */}
                {currentStep === 6 && (
                    <div className="flex flex-col gap-6">
                        <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">6) Iogurte com muesli</h2>
                        <Card className="p-6">
                            <div className="flex items-center gap-3">
                                <span className="text-4xl">🥣</span>
                                <div>
                                    <p className="text-[var(--atreve-text-main)] font-semibold">Incluído no menu</p>
                                    <p className="text-sm text-[var(--atreve-text-muted)]">Iogurte com muesli, mel e bagas de goji</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}

                {/* Step 7: Bebida Quente */}
                {currentStep === 7 && (
                    <div className="flex flex-col gap-6">
                        <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">7) Bebida quente</h2>
                        <div className="grid grid-cols-2 gap-3">
                            {BEBIDAS_QUENTES.map((beb) => (
                                <button
                                    key={beb.id}
                                    onClick={() => setBebidaQuente(beb.id)}
                                    className={clsx(
                                        'p-4 rounded-xl border text-left transition-all',
                                        bebidaQuente === beb.id
                                            ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)]'
                                            : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)]'
                                    )}
                                >
                                    {beb.nome}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 8: Resumo */}
                {currentStep === 8 && (
                    <div className="flex flex-col gap-6">
                        <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">Resumo do Menu</h2>

                        <Card>
                            <div className="space-y-3 text-sm">
                                <div className="flex items-start gap-2">
                                    <span className="text-[var(--atreve-primary)]">✓</span>
                                    <span>Sumo de laranja natural</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-[var(--atreve-primary)]">✓</span>
                                    <span>{OPCOES_PRINCIPAIS.find(o => o.id === opcaoPrincipal)?.label} ({PAES.find(p => p.id === tipoPao)?.nome})</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-[var(--atreve-primary)]">✓</span>
                                    <span>Panquecas com {toppings.find((t: Ingredient) => t.id === topping)?.nome} e {frutas.find((f: Ingredient) => f.id === fruta)?.nome}</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-[var(--atreve-primary)]">✓</span>
                                    <span>Iogurte com muesli, mel e bagas de goji</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-[var(--atreve-primary)]">✓</span>
                                    <span>{BEBIDAS_QUENTES.find(b => b.id === bebidaQuente)?.nome}</span>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-[var(--glass-border)] flex justify-between items-center">
                                <span className="font-bold text-lg">Total</span>
                                <span className="text-[var(--atreve-primary)] font-bold text-2xl">€11.00</span>
                            </div>
                        </Card>

                        {/* Notes Field */}
                        <div>
                            <label className="block text-sm font-medium text-[var(--atreve-text-muted)] mb-2">
                                Notas ou pedidos especiais
                            </label>
                            <textarea
                                value={notas}
                                onChange={(e) => setNotas(e.target.value)}
                                placeholder="Ex: Sem gelo, molho à parte..."
                                className="w-full p-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] text-[var(--atreve-text-main)] placeholder-gray-500 focus:border-[var(--atreve-primary)] focus:outline-none transition-all resize-none h-24"
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Right Side: Desktop Preview */}
            <div className="hidden lg:block w-1/3 sticky top-6 h-fit">
                <h3 className="text-lg font-bold text-[var(--atreve-text-main)] mb-4">O teu Menu</h3>
                <MenuPreview
                    opcaoPrincipal={opcaoPrincipal}
                    topping={topping}
                    bebidaQuente={bebidaQuente}
                    customImage={previewImage}
                />
            </div>

            {/* Bottom Actions */}
            <div className="fixed bottom-0 left-0 right-0 p-4 glass-panel rounded-t-3xl z-50">
                {currentStep < getTotalSteps() ? (
                    <Button
                        fullWidth
                        onClick={handleNext}
                        disabled={!canProceed()}
                        className={!canProceed() ? 'opacity-50 cursor-not-allowed' : ''}
                    >
                        Próximo Passo
                    </Button>
                ) : (
                    <Button
                        fullWidth
                        onClick={handleFinish}
                        disabled={!canProceed()}
                    >
                        {editId ? 'Atualizar Pedido' : 'Adicionar à Mesa (€11.00)'}
                    </Button>
                )}
            </div>
        </div>
    );
}

export default function MenuAtrevetePage() {
    return (
        <Suspense fallback={<div>A carregar...</div>}>
            <MenuAtreveteContent />
        </Suspense>
    );
}
