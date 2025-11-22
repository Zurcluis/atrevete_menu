'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/store';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Ingredient, IngredientType } from '@/types';
import clsx from 'clsx';

const STEPS: { title: string; type: IngredientType }[] = [
    { title: 'Base', type: 'base' },
    { title: 'Proteínas', type: 'proteina' },
    { title: 'Queijos', type: 'queijo' },
    { title: 'Vegetais', type: 'vegetal' },
    { title: 'Toppings', type: 'topping' },
];

export default function CustomBrunchPage() {
    const router = useRouter();
    const { ingredients, addToOrder, selectedTableId } = useStore();

    const [currentStep, setCurrentStep] = useState(0);
    const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>([]);

    const currentStepData = STEPS[currentStep];
    const isLastStep = currentStep === STEPS.length; // Last step is Summary

    const stepIngredients = ingredients.filter(i => i.tipo === currentStepData?.type);

    const toggleIngredient = (ingredient: Ingredient) => {
        setSelectedIngredients(prev => {
            const exists = prev.find(i => i.id === ingredient.id);
            if (exists) {
                return prev.filter(i => i.id !== ingredient.id);
            } else {
                return [...prev, ingredient];
            }
        });
    };

    const handleNext = () => {
        if (currentStep < STEPS.length) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        } else {
            router.back();
        }
    };

    const handleFinish = () => {
        if (!selectedTableId) return;

        const basePrice = 5.0; // Preço base do custom brunch
        const extrasPrice = selectedIngredients.reduce((acc, i) => acc + i.precoExtra, 0);
        const totalPrice = basePrice + extrasPrice;

        addToOrder(selectedTableId, {
            nomePrato: 'Brunch Personalizado',
            quantidade: 1,
            precoUnitario: totalPrice,
            isPersonalizado: true,
            ingredientesExtras: selectedIngredients,
            pratoId: undefined // Custom
        });

        router.push('/cart');
    };

    const totalPrice = 5.0 + selectedIngredients.reduce((acc, i) => acc + i.precoExtra, 0);

    return (
        <div className="min-h-screen pb-24 pt-6 px-4">
            <div className="flex items-center justify-between mb-6">
                <button onClick={handleBack} className="text-[var(--atreve-text-muted)]">← Voltar</button>
                <h1 className="text-xl font-bold text-gradient">Cria o teu Brunch</h1>
                <div className="w-8" /> {/* Spacer */}
            </div>

            {/* Progress Bar */}
            <div className="flex gap-1 mb-8">
                {STEPS.map((_, idx) => (
                    <div
                        key={idx}
                        className={clsx(
                            'h-1 flex-1 rounded-full transition-colors',
                            idx <= currentStep ? 'bg-[var(--atreve-primary)]' : 'bg-[rgba(255,255,255,0.1)]'
                        )}
                    />
                ))}
                <div className={clsx('h-1 flex-1 rounded-full', isLastStep ? 'bg-[var(--atreve-primary)]' : 'bg-[rgba(255,255,255,0.1)]')} />
            </div>

            {!isLastStep ? (
                <div className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">Escolhe {currentStepData.title}</h2>

                    <div className="grid grid-cols-2 gap-3">
                        {stepIngredients.map(ing => {
                            const isSelected = selectedIngredients.some(i => i.id === ing.id);
                            return (
                                <button
                                    key={ing.id}
                                    onClick={() => toggleIngredient(ing)}
                                    className={clsx(
                                        'p-4 rounded-xl border text-left transition-all',
                                        isSelected
                                            ? 'bg-[rgba(229,154,71,0.2)] border-[var(--atreve-primary)] text-[var(--atreve-text-main)]'
                                            : 'bg-[rgba(255,255,255,0.05)] border-[var(--glass-border)] text-[var(--atreve-text-muted)]'
                                    )}
                                >
                                    <div className="font-bold">{ing.nome}</div>
                                    <div className="text-xs opacity-70">+€{ing.precoExtra.toFixed(2)}</div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            ) : (
                // SUMMARY STEP
                <div className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold text-[var(--atreve-text-main)]">Resumo</h2>

                    <Card className="flex flex-col gap-4">
                        <div className="flex justify-between">
                            <span>Base Brunch</span>
                            <span>€5.00</span>
                        </div>
                        {selectedIngredients.map(ing => (
                            <div key={ing.id} className="flex justify-between text-sm text-[var(--atreve-text-muted)]">
                                <span>+ {ing.nome}</span>
                                <span>€{ing.precoExtra.toFixed(2)}</span>
                            </div>
                        ))}
                        <div className="h-px bg-[var(--glass-border)] my-2" />
                        <div className="flex justify-between text-xl font-bold text-[var(--atreve-primary)]">
                            <span>Total</span>
                            <span>€{totalPrice.toFixed(2)}</span>
                        </div>
                    </Card>
                </div>
            )}

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 p-4 glass-panel rounded-t-3xl z-50">
                <div className="flex justify-between items-center mb-4 px-2">
                    <span className="text-sm text-[var(--atreve-text-muted)]">Total Estimado</span>
                    <span className="text-xl font-bold text-[var(--atreve-primary)]">€{totalPrice.toFixed(2)}</span>
                </div>

                <Button
                    fullWidth
                    onClick={isLastStep ? handleFinish : handleNext}
                >
                    {isLastStep ? 'Adicionar à Mesa' : 'Próximo Passo'}
                </Button>
            </div>
        </div>
    );
}
