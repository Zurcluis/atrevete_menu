'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/store';
import { Dish } from '@/types';
import { CategoryNav } from '@/components/CategoryNav';
import { DishCard } from '@/components/DishCard';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import Image from 'next/image';

export default function MenuPage() {
    const router = useRouter();
    const {
        categories,
        dishes,
        ingredients,
        addToOrder,
        selectedTableId,
        seatNumber,
        getCurrentOrder
    } = useStore();

    const [activeCategory, setActiveCategory] = useState(categories[0]?.id || '');

    const currentOrder = getCurrentOrder();
    const cartItemCount = currentOrder?.itens.reduce((acc, item) => acc + item.quantidade, 0) || 0;

    const filteredDishes = dishes.filter(d => d.categoriaId === activeCategory);

    const fixedMenus = filteredDishes.filter(d => d.id.startsWith('menu_'));
    const otherDishes = filteredDishes.filter(d => !d.id.startsWith('menu_'));

    const handleAddDish = (dish: Dish) => {
        if (!selectedTableId) return;

        addToOrder(selectedTableId, {
            nomePrato: dish.nome,
            pratoId: dish.id,
            quantidade: 1,
            precoUnitario: dish.precoBase,
            isPersonalizado: false
        });
    };

    const handleViewTable = (dish: Dish) => {
        router.push(`/mesa-view?dishId=${dish.id}`);
    };

    const handleAddExtra = (extraId: string, nome: string, preco: number) => {
        if (!selectedTableId) return;
        addToOrder(selectedTableId, {
            nomePrato: nome,
            quantidade: 1,
            precoUnitario: preco,
            isPersonalizado: false,
            pratoId: extraId
        });
    };

    const handleRestart = () => {
        if (confirm('Recomeçar do início? Irá perder a seleção de mesa e pedidos atuais.')) {
            // Clear localStorage to ensure fresh start
            localStorage.clear();
            // Force redirect to root
            window.location.href = '/';
        }
    };

    const extras = ingredients.filter(i => i.tipo === 'proteina' && i.precoExtra > 0);

    const getMenuImage = (menuId: string) => {
        if (menuId === 'menu_atrevete') return '/menus/atrevete_a_escolher/completo.png';
        if (menuId === 'menu_croissant') return '/menus/menu_croissant.png';
        if (menuId === 'menu_infantil') return '/menus/B.png';
        return '';
    };

    return (
        <div className="min-h-screen pb-32 relative">
            {/* Header */}
            <div className="pt-6 px-4 flex justify-between items-center mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-gradient">Menu</h1>
                    {selectedTableId && (
                        <p className="text-xs text-[var(--atreve-text-muted)]">
                            Mesa {selectedTableId.replace('mesa_', '').toUpperCase()} • Lugar {seatNumber}
                        </p>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <button 
                        onClick={handleRestart}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] text-xs text-[var(--atreve-text-muted)] hover:text-white hover:border-[var(--atreve-primary)] transition-all"
                    >
                        <span>🔄</span>
                        <span className="hidden sm:inline">Recomeçar</span>
                    </button>

                    <div className="relative">
                        <Button
                            variant="secondary"
                            className="!p-2 rounded-full w-10 h-10 flex items-center justify-center"
                            onClick={() => router.push('/cart')}
                        >
                            🛒
                        </Button>
                        {cartItemCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-[var(--atreve-neon)] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                {cartItemCount}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Top Tabs */}
            <CategoryNav
                categories={categories}
                activeCategoryId={activeCategory}
                onSelectCategory={setActiveCategory}
            />

            <div className="px-4">
                {/* BRUNCH CATEGORY - Special Layout */}
                {activeCategory === 'cat_brunch' && (
                    <div className="flex flex-col gap-6">
                        {/* Fixed Menus with Images */}
                        <div>
                            <h3 className="text-lg font-bold text-[var(--atreve-text-main)] mb-3">Menus Fixos</h3>
                            <div className="flex flex-col gap-4">
                                {fixedMenus.map(menu => (
                                    <Card
                                        key={menu.id}
                                        className="overflow-hidden cursor-pointer hover:border-[var(--atreve-primary)] transition-all p-0"
                                        onClick={() => {
                                            if (menu.id === 'menu_atrevete') router.push('/menu-atrevete');
                                            else if (menu.id === 'menu_croissant') router.push('/menu-croissant');
                                            else if (menu.id === 'menu_infantil') router.push('/menu-infantil');
                                        }}
                                    >
                                        <div className="relative h-48 w-full">
                                            {getMenuImage(menu.id) && (
                                                <Image
                                                    src={getMenuImage(menu.id)}
                                                    alt={menu.nome}
                                                    fill
                                                    className="object-cover"
                                                />
                                            )}
                                        </div>
                                        <div className="p-4 flex flex-col gap-3">
                                            <div className="flex justify-between items-start">
                                                <h4 className="text-lg font-bold text-[var(--atreve-text-main)]">{menu.nome}</h4>
                                                <span className="text-[var(--atreve-primary)] font-bold">€{menu.precoBase.toFixed(2)}</span>
                                            </div>
                                            <p className="text-sm text-[var(--atreve-text-muted)]">{menu.descricao}</p>
                                            <div className="flex justify-end mt-2">
                                                <Button variant="primary" className="text-sm py-2 px-4">
                                                    Personalizar →
                                                </Button>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        {/* Create Your Brunch */}
                        <div
                            className="glass-card p-6 bg-gradient-to-br from-[rgba(229,154,71,0.1)] to-[rgba(255,43,51,0.1)] border-[var(--atreve-primary)] cursor-pointer"
                            onClick={() => router.push('/custom-brunch')}
                        >
                            <h3 className="text-xl font-bold text-[var(--atreve-primary)] mb-1">Atreve-te a criar o teu brunch!</h3>
                            <p className="text-sm text-[var(--atreve-text-muted)] mb-3">Escolhe a base, proteínas, vegetais e muito mais.</p>
                            <Button variant="primary" className="text-sm py-2 px-4">Começar Agora</Button>
                        </div>

                        {/* Extras */}
                        {extras.length > 0 && (
                            <div>
                                <h3 className="text-lg font-bold text-[var(--atreve-text-main)] mb-3">Extras</h3>
                                <div className="flex flex-col gap-3">
                                    {extras.map(extra => (
                                        <Card key={extra.id} className="flex justify-between items-center">
                                            <div>
                                                <h4 className="font-bold text-[var(--atreve-text-main)]">{extra.nome}</h4>
                                                <span className="text-sm text-[var(--atreve-text-muted)]">€{extra.precoExtra.toFixed(2)}</span>
                                            </div>
                                            <Button
                                                variant="secondary"
                                                className="!p-2 !px-4 text-sm"
                                                onClick={() => handleAddExtra(extra.id, extra.nome, extra.precoExtra)}
                                            >
                                                + Adicionar
                                            </Button>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* OTHER CATEGORIES - Normal Grid */}
                {activeCategory !== 'cat_brunch' && (
                    <div className="grid grid-cols-1 gap-6 pb-6">
                        {otherDishes.map(dish => (
                            <DishCard
                                key={dish.id}
                                dish={dish}
                                onAdd={handleAddDish}
                                onViewTable={dish.podeMostrarNaMesa ? handleViewTable : undefined}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
