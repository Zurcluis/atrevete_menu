'use client';

import Image from 'next/image';
import clsx from 'clsx';

interface MenuPreviewProps {
    opcaoPrincipal?: string | null;
    topping?: string | null;
    fruta?: string | null;
    bebidaQuente?: string | null;
    className?: string;
    customImage?: string; // New prop for full override
}

export function MenuPreview({
    opcaoPrincipal,
    topping,
    fruta,
    bebidaQuente,
    className,
    customImage
}: MenuPreviewProps) {

    if (customImage) {
        return (
            <div className={clsx("relative w-full aspect-square glass-card overflow-hidden", className)}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full transition-all duration-500 animate-in fade-in zoom-in">
                    <Image
                        src={customImage}
                        alt="Preview"
                        fill
                        className="object-contain p-4"
                        priority
                    />
                </div>
            </div>
        );
    }

    const getBaseImage = () => {
        if (opcaoPrincipal === 'A') return '/menus/A.png';
        if (opcaoPrincipal === 'B') return '/menus/B.png';
        if (opcaoPrincipal === 'C') return '/menus/c.png';
        if (opcaoPrincipal === 'D') return '/menus/c.png'; // Using C as placeholder for D
        return null;
    };

    const getToppingImage = () => {
        if (topping === 'topping_mel') return '/menus/Mel.png';
        if (topping === 'topping_nutella') return '/menus/Nutella.png';
        return null;
    };

    const getDrinkImage = () => {
        if (bebidaQuente === 'bebida_abatanado') return '/menus/Abatanado.png';
        if (bebidaQuente) return '/menus/Bebida quente.png';
        return null;
    };

    return (
        <div className={clsx("relative w-full aspect-square glass-card overflow-hidden", className)}>
            <div className="absolute inset-0 bg-black/20" />

            {/* Base Plate (Center) */}
            {getBaseImage() && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] transition-all duration-500 animate-in fade-in zoom-in">
                    <Image
                        src={getBaseImage()!}
                        alt="Prato Principal"
                        fill
                        className="object-contain"
                    />
                </div>
            )}

            {/* Juice (Top Left) */}
            <div className="absolute top-4 left-4 w-[25%] h-[25%] transition-all duration-500 delay-100 animate-in fade-in slide-in-from-left">
                <Image
                    src="/menus/Sumo_de_Laranja.png"
                    alt="Sumo"
                    fill
                    className="object-contain"
                />
            </div>

            {/* Yogurt (Top Right) */}
            <div className="absolute top-4 right-4 w-[25%] h-[25%] transition-all duration-500 delay-200 animate-in fade-in slide-in-from-right">
                <Image
                    src="/menus/Muesli.png"
                    alt="Muesli"
                    fill
                    className="object-contain"
                />
            </div>

            {/* Topping Overlay (On Plate) */}
            {getToppingImage() && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] z-10 transition-all duration-500 delay-300 animate-in fade-in zoom-in">
                    <Image
                        src={getToppingImage()!}
                        alt="Topping"
                        fill
                        className="object-contain opacity-90"
                    />
                </div>
            )}

            {/* Drink (Bottom Right) */}
            {getDrinkImage() && (
                <div className="absolute bottom-4 right-4 w-[30%] h-[30%] z-20 transition-all duration-500 delay-400 animate-in fade-in slide-in-from-bottom">
                    <Image
                        src={getDrinkImage()!}
                        alt="Bebida"
                        fill
                        className="object-contain drop-shadow-xl"
                    />
                </div>
            )}

            {/* Empty State Placeholder */}
            {!opcaoPrincipal && (
                <div className="absolute inset-0 flex items-center justify-center text-[var(--atreve-text-muted)]">
                    <p className="text-sm">Começa a escolher para ver o teu menu!</p>
                </div>
            )}
        </div>
    );
}
