interface CategoryIconProps {
    name: string;
    className?: string;
}

export function CategoryIcon({ name, className = "w-12 h-12" }: CategoryIconProps) {
    const lower = name.toLowerCase();

    // Entradas - Cheese icon
    if (lower.includes('entrada')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 32L32 8L56 32L32 56L8 32Z" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="20" cy="28" r="3" fill="currentColor" />
                <circle cx="32" cy="38" r="4" fill="currentColor" />
                <circle cx="44" cy="28" r="3" fill="currentColor" />
            </svg>
        );
    }

    // Carnes - Meat/Steak icon
    if (lower.includes('carne')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 20C12 16 16 12 20 12H44C48 12 52 16 52 20V44C52 48 48 52 44 52H20C16 52 12 48 12 44V20Z" fill="white" stroke="white" strokeWidth="2" />
                <line x1="20" y1="24" x2="44" y2="24" stroke="currentColor" strokeWidth="1.5" />
                <line x1="20" y1="32" x2="44" y2="32" stroke="currentColor" strokeWidth="1.5" />
                <line x1="20" y1="40" x2="44" y2="40" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        );
    }

    // Francesinhas - Sandwich icon
    if (lower.includes('francesinha')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 22H54V26H10V22Z" fill="white" stroke="white" strokeWidth="1.5" />
                <path d="M14 26H50V32H14V26Z" fill="white" />
                <path d="M14 32H50V38H14V32Z" fill="white" opacity="0.8" />
                <path d="M10 38H54V42H10V38Z" fill="white" stroke="white" strokeWidth="1.5" />
            </svg>
        );
    }

    // Cachorros - Hot dog icon
    if (lower.includes('cachorro')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="32" cy="32" rx="24" ry="10" fill="white" stroke="white" strokeWidth="2" />
                <ellipse cx="32" cy="32" rx="20" ry="6" fill="currentColor" />
                <path d="M12 28C12 28 20 24 32 24C44 24 52 28 52 28" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
        );
    }

    // Hambúrgueres - Burger icon
    if (lower.includes('hambúrguer') || lower.includes('hamburger')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 20C10 16 14 12 32 12C50 12 54 16 54 20V24H10V20Z" fill="white" stroke="white" strokeWidth="2" />
                <rect x="10" y="24" width="44" height="8" fill="white" />
                <rect x="10" y="32" width="44" height="8" fill="white" opacity="0.7" />
                <path d="M10 40H54V44C54 48 50 52 32 52C14 52 10 48 10 44V40Z" fill="white" stroke="white" strokeWidth="2" />
                <circle cx="20" cy="28" r="2" fill="currentColor" />
                <circle cx="32" cy="28" r="2" fill="currentColor" />
                <circle cx="44" cy="28" r="2" fill="currentColor" />
            </svg>
        );
    }

    // Sandes - Sandwich icon
    if (lower.includes('sandes') || lower.includes('pão')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 18L32 12L56 18V24H8V18Z" fill="white" stroke="white" strokeWidth="2" />
                <rect x="8" y="24" width="48" height="6" fill="white" />
                <rect x="8" y="30" width="48" height="6" fill="white" opacity="0.8" />
                <rect x="8" y="36" width="48" height="6" fill="white" />
                <path d="M8 42H56V48L32 54L8 48V42Z" fill="white" stroke="white" strokeWidth="2" />
            </svg>
        );
    }

    // Pratos - Plate icon
    if (lower.includes('prato')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="34" r="22" fill="white" stroke="white" strokeWidth="2" />
                <circle cx="32" cy="34" r="16" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M28 12V20M32 10V20M36 12V20" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
        );
    }

    // Saladas - Salad/Bowl icon
    if (lower.includes('salada')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 28C12 28 16 20 32 20C48 20 52 28 52 28L48 48C48 52 44 56 32 56C20 56 16 52 16 48L12 28Z" fill="white" stroke="white" strokeWidth="2" />
                <ellipse cx="24" cy="30" rx="4" ry="3" fill="currentColor" />
                <ellipse cx="36" cy="32" rx="5" ry="4" fill="currentColor" />
                <ellipse cx="28" cy="38" rx="4" ry="3" fill="currentColor" />
            </svg>
        );
    }

    // Sobremesas - Cake icon
    if (lower.includes('sobremesa')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 32L20 52H44L48 32H16Z" fill="white" stroke="white" strokeWidth="2" />
                <rect x="14" y="28" width="36" height="4" fill="white" stroke="white" strokeWidth="2" />
                <path d="M28 12V28M32 8V28M36 12V28" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <circle cx="28" cy="10" r="2" fill="white" />
                <circle cx="32" cy="6" r="2" fill="white" />
                <circle cx="36" cy="10" r="2" fill="white" />
            </svg>
        );
    }

    // Extras - Fries icon
    if (lower.includes('extra')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 24L18 52H28L26 24H20ZM28 20L26 52H36L34 20H28ZM36 24L34 52H44L46 24H36ZM44 28L42 52H52L54 28H44Z" fill="white" stroke="white" strokeWidth="1.5" />
                <path d="M16 24C16 20 18 16 22 16H50C54 16 56 20 56 24V28H16V24Z" fill="white" stroke="white" strokeWidth="2" />
            </svg>
        );
    }

    // Sangria - Pitcher icon
    if (lower.includes('sangria')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 16H28V12H36V16H40L44 48C44 52 40 56 32 56C24 56 20 52 20 48L24 16Z" fill="white" stroke="white" strokeWidth="2" />
                <path d="M24 16H40V24H24V16Z" fill="white" />
                <path d="M40 20H48L44 32H40V20Z" fill="white" stroke="white" strokeWidth="2" />
                <circle cx="28" cy="36" r="2" fill="currentColor" />
                <circle cx="36" cy="40" r="2" fill="currentColor" />
            </svg>
        );
    }

    // Vinhos - Wine bottle icon
    if (lower.includes('vinho')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="26" y="8" width="12" height="8" rx="2" fill="white" stroke="white" strokeWidth="2" />
                <path d="M28 16H36V28C36 32 34 34 32 34C30 34 28 32 28 28V16Z" fill="white" stroke="white" strokeWidth="2" />
                <rect x="28" y="34" width="8" height="20" rx="1" fill="white" stroke="white" strokeWidth="2" />
                <ellipse cx="32" cy="54" rx="6" ry="2" fill="white" stroke="white" strokeWidth="2" />
            </svg>
        );
    }

    // Cervejas & Cidras - Beer glass icon
    if (lower.includes('cerveja') || lower.includes('cidra')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 16H44L42 52C42 54 40 56 36 56H28C24 56 22 54 22 52L20 16Z" fill="white" stroke="white" strokeWidth="2" />
                <ellipse cx="32" cy="16" rx="12" ry="4" fill="white" stroke="white" strokeWidth="2" />
                <path d="M42 28H48C50 28 52 30 52 32V40C52 42 50 44 48 44H42" stroke="white" strokeWidth="2" />
                <line x1="24" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
            </svg>
        );
    }

    // Digestivos - Cocktail glass icon
    if (lower.includes('digestivo') || lower.includes('whisky') || lower.includes('gin')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 12L20 28L32 36L44 28L48 12H16Z" fill="white" stroke="white" strokeWidth="2" />
                <rect x="30" y="36" width="4" height="16" fill="white" />
                <rect x="24" y="52" width="16" height="2" rx="1" fill="white" />
                <line x1="20" y1="12" x2="44" y2="12" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
        );
    }

    // Brunch - Pancakes icon
    if (lower.includes('brunch')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="32" cy="24" rx="16" ry="4" fill="white" stroke="white" strokeWidth="2" />
                <ellipse cx="32" cy="32" rx="16" ry="4" fill="white" stroke="white" strokeWidth="2" />
                <ellipse cx="32" cy="40" rx="16" ry="4" fill="white" stroke="white" strokeWidth="2" />
                <circle cx="26" cy="24" r="1.5" fill="currentColor" />
                <circle cx="38" cy="24" r="1.5" fill="currentColor" />
                <circle cx="24" cy="32" r="1.5" fill="currentColor" />
                <circle cx="40" cy="32" r="1.5" fill="currentColor" />
            </svg>
        );
    }

    // Bebidas - Generic drink icon
    if (lower.includes('bebida')) {
        return (
            <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="24" y="16" width="16" height="36" rx="2" fill="white" stroke="white" strokeWidth="2" />
                <rect x="22" y="12" width="20" height="4" rx="2" fill="white" stroke="white" strokeWidth="2" />
                <rect x="26" y="20" width="12" height="20" fill="currentColor" opacity="0.3" />
                <line x1="28" y1="8" x2="28" y2="12" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
        );
    }

    // Default/fallback icon - Utensils
    return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 8V28C24 30 26 32 28 32V56M28 8V32M32 8V32" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <path d="M40 8V24C40 24 40 28 44 28C48 28 48 24 48 24V8M44 28V56" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}
