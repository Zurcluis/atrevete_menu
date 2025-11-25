'use client';

import { useRouter } from 'next/navigation';
import { useMenu } from '@/hooks/useMenu';
import { CategoryIcon } from '@/components/CategoryIcon';

export default function CategoriasPage() {
    const router = useRouter();
    const { categorias, loading } = useMenu();

    const handleCategorySelect = (id: number) => {
        router.push(`/menu?categoria=${id}`);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-center space-y-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B2C] mx-auto"></div>
                    <p className="text-white/60 font-medium animate-pulse">Carregando categorias...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pb-24 selection:bg-[#FF6B2C]/30 relative overflow-hidden">
            {/* Premium Background Effects */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#FF6B2C]/10 rounded-full blur-[150px] animate-pulse-slow" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] animate-pulse-slow delay-1000" />
                <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] opacity-30" />
            </div>

            <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5">
                <div className="p-6 flex items-center justify-between max-w-7xl mx-auto w-full">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-white/60 hover:text-white transition-colors group px-3 py-2 rounded-full hover:bg-white/5"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform">←</span>
                        <span className="text-sm font-medium">Voltar</span>
                    </button>

                    <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
                        Menu
                    </h1>

                    <div className="w-20" /> {/* Spacer */}
                </div>
            </header>

            <main className="p-6 relative z-10 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {categorias.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => handleCategorySelect(cat.id)}
                            className="group relative aspect-square rounded-3xl p-6 flex flex-col items-center justify-center gap-4 transition-all duration-500 hover:scale-[1.02] overflow-hidden"
                        >
                            {/* Glass Card Background */}
                            <div className="absolute inset-0 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl transition-colors duration-500 group-hover:bg-white/10 group-hover:border-[#FF6B2C]/30" />

                            {/* Inner Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Icon Container */}
                            <div className="relative z-10 p-4 rounded-2xl bg-white/5 group-hover:bg-[#FF6B2C]/20 transition-colors duration-500 ring-1 ring-white/10 group-hover:ring-[#FF6B2C]/40">
                                <div className="text-white/80 group-hover:text-[#FF6B2C] group-hover:scale-110 transition-all duration-500 transform">
                                    <CategoryIcon name={cat.nome} className="w-12 h-12 md:w-16 md:h-16" />
                                </div>
                            </div>

                            {/* Text */}
                            <div className="relative z-10 flex flex-col items-center gap-1">
                                <span className="font-bold text-white/90 text-sm md:text-lg tracking-wide group-hover:text-white transition-colors">
                                    {cat.nome}
                                </span>
                                <span className="text-[10px] md:text-xs text-[#FF6B2C] font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                    Ver Produtos →
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            </main>

            {/* Floating Cart Button */}
            <div className="fixed bottom-8 right-8 z-50">
                <button
                    onClick={() => router.push('/cart')}
                    className="group bg-[#FF6B2C] hover:bg-[#FF5722] text-white p-5 rounded-full shadow-lg shadow-[#FF6B2C]/30 transition-all duration-300 hover:scale-110 hover:shadow-[#FF6B2C]/50 flex items-center justify-center relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-2xl relative z-10 transform group-hover:rotate-12 transition-transform duration-300">🛒</span>
                </button>
            </div>
        </div>
    );
}
