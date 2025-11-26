'use client';

import { useRouter } from 'next/navigation';

export default function IdiomaPage() {
    const router = useRouter();

    const handleLanguageSelect = (lang: string) => {
        // Future: setLanguage(lang);
        router.push('/menu');
    };

    const languages = [
        { code: 'pt', label: 'Português', flag: '🇵🇹', shortCode: 'PT' },
        { code: 'en', label: 'English', flag: '🇬🇧', shortCode: 'EN' },
        { code: 'fr', label: 'Français', flag: '🇫🇷', shortCode: 'FR' },
        { code: 'es', label: 'Español', flag: '🇪🇸', shortCode: 'ES' },
    ];

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden safe-area-top safe-area-bottom">
            {/* Background Glow */}
            <div className="absolute top-[-30%] left-[-20%] w-[70%] h-[70%] bg-[#D4A03A] rounded-full blur-[150px] opacity-8 pointer-events-none" />
            <div className="absolute bottom-[-30%] right-[-20%] w-[60%] h-[60%] bg-[#C87533] rounded-full blur-[150px] opacity-6 pointer-events-none" />

            <div className="z-10 w-full max-w-md space-y-10 text-center animate-fade-in-up">
                {/* Header */}
                <div className="space-y-3">
                    <h1 className="text-4xl font-bold tracking-tight">
                        <span className="text-gradient-gold">Bem-vindo</span>
                    </h1>
                    <p className="text-white/50 text-lg">Selecione o seu idioma</p>
                </div>

                {/* Language Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {languages.map((lang, index) => (
                        <button
                            key={lang.code}
                            onClick={() => handleLanguageSelect(lang.code)}
                            className="glass-card group relative p-6 transition-all duration-300 hover:scale-[1.02] flex flex-col items-center gap-4 animate-scale-in"
                            style={{ animationDelay: `${index * 75}ms`, opacity: 0 }}
                        >
                            {/* Flag with glow effect */}
                            <div className="relative">
                                <span className="text-5xl filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300 block">
                                    {lang.flag}
                                </span>
                                <div className="absolute inset-0 bg-[#D4A03A]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            
                            {/* Language short code */}
                            <span className="text-2xl font-bold text-white/90 group-hover:text-white transition-colors">
                                {lang.shortCode}
                            </span>
                            
                            {/* Full name */}
                            <span className="text-sm text-white/50 group-hover:text-white/70 transition-colors font-medium">
                                {lang.label}
                            </span>

                            {/* Hover border glow */}
                            <div className="absolute inset-0 rounded-[24px] border-2 border-transparent group-hover:border-[#D4A03A]/30 transition-colors pointer-events-none" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
