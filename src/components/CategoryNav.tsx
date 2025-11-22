import React from 'react';
import clsx from 'clsx';
import { Category } from '../types';

interface CategoryNavProps {
    categories: Category[];
    activeCategoryId: string;
    onSelectCategory: (id: string) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
    categories,
    activeCategoryId,
    onSelectCategory
}) => {
    return (
        <div className="sticky top-0 z-40 glass-panel pb-2 pt-2 px-2 mb-4 border-b border-[var(--glass-border)]">
            <div className="flex overflow-x-auto hide-scrollbar gap-2 p-2">
                {categories.sort((a, b) => a.ordem - b.ordem).map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => onSelectCategory(cat.id)}
                        className={clsx(
                            'whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all',
                            activeCategoryId === cat.id
                                ? 'bg-[rgba(229,154,71,0.2)] text-[var(--atreve-primary)] border border-[rgba(229,154,71,0.3)] shadow-[0_0_10px_rgba(229,154,71,0.2)]'
                                : 'text-[var(--atreve-text-muted)] hover:text-[var(--atreve-text-main)]'
                        )}
                    >
                        {cat.nome}
                    </button>
                ))}
            </div>
        </div>
    );
}
