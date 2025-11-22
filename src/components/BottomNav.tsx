import React from 'react';
import clsx from 'clsx';
import { Category } from '../types';

interface BottomNavProps {
    categories: Category[];
    activeCategoryId: string;
    onSelectCategory: (id: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
    categories,
    activeCategoryId,
    onSelectCategory
}) => {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 glass-panel rounded-t-3xl pb-safe pt-2 px-2">
            <div className="flex overflow-x-auto hide-scrollbar gap-2 p-2 safe-area-bottom">
                {categories.sort((a, b) => a.ordem - b.ordem).map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => onSelectCategory(cat.id)}
                        className={clsx(
                            'whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all',
                            activeCategoryId === cat.id
                                ? 'bg-[rgba(229,154,71,0.2)] text-[var(--atreve-primary)] border border-[rgba(229,154,71,0.3)]'
                                : 'text-[var(--atreve-text-muted)] hover:text-[var(--atreve-text-main)]'
                        )}
                    >
                        {cat.nome}
                    </button>
                ))}
            </div>
        </div>
    );
};
