import React from 'react';
import { Dish } from '../types';
import { Card } from './Card';
import { Button } from './Button';

interface DishCardProps {
    dish: Dish;
    onAdd: (dish: Dish) => void;
    onViewTable?: (dish: Dish) => void;
}

export const DishCard: React.FC<DishCardProps> = ({ dish, onAdd, onViewTable }) => {
    return (
        <Card className="flex flex-col gap-3 overflow-hidden">
            <div className="relative w-full h-40 rounded-xl overflow-hidden bg-black/20">
                {/* Placeholder or Real Image */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-xs">
                    {/* In a real app, use Next/Image with the dish.imagemCardUrl */}
                    <span className="text-[var(--atreve-text-muted)] opacity-50">Imagem: {dish.nome}</span>
                </div>
            </div>

            <div className="flex flex-col gap-1">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-[var(--atreve-text-main)]">{dish.nome}</h3>
                    <span className="text-[var(--atreve-primary)] font-bold">€{dish.precoBase.toFixed(2)}</span>
                </div>
                <p className="text-sm text-[var(--atreve-text-muted)] line-clamp-2">{dish.descricao}</p>
            </div>

            <div className="flex gap-2 mt-2">
                <Button
                    variant="primary"
                    className="flex-1 text-sm py-2"
                    onClick={() => onAdd(dish)}
                >
                    Adicionar
                </Button>

                {dish.podeMostrarNaMesa && onViewTable && (
                    <Button
                        variant="secondary"
                        className="px-3 py-2"
                        onClick={() => onViewTable(dish)}
                        title="Ver na mesa"
                    >
                        👁️
                    </Button>
                )}
            </div>
        </Card>
    );
};
