'use client';

import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';

export default function IdiomaPage() {
    const router = useRouter();
    // const setLanguage = useCartStore((state) => state.setLanguage); // Future implementation

    const handleLanguageSelect = (lang: string) => {
        // setLanguage(lang);
        router.push('/categorias');
    };

    const languages = [
        { code: 'pt', label: 'Português', flag: '🇵🇹' },
        { code: 'en', label: 'English', flag: '🇬🇧' },
        { code: 'fr', label: 'Français', flag: '🇫🇷' },
        { code: 'es', label: 'Español', flag: '🇪🇸' },
    ];

    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#FF6B2C]/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />

            <div className="z-10 w-full max-w-md space-y-8 text-center">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                        Bem-vindo
                    </h1>
                    <p className="text-white/40 text-lg">Selecione o seu idioma</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            onClick={() => handleLanguageSelect(lang.code)}
                            className="group relative bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#FF6B2C]/50 rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl flex flex-col items-center gap-3 backdrop-blur-md"
                        >
                            <span className="text-4xl filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                                {lang.flag}
                            </span>
                            <span className="font-medium text-white/80 group-hover:text-white">
                                {lang.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
