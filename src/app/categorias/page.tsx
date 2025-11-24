'use client';

import { useRouter } from 'next/navigation';
import { useMenu } from '@/hooks/useMenu';
import { CategoryIcon } from '@/components/CategoryIcon';

export default function CategoriasPage() {
    const router = useRouter();
    const { categorias, loading } = useMenu();

    const handleCategorySelect = (id: number) => {
        // Navigate to menu page with category pre-selected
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
        <div className="min-h-screen bg-black text-white pb-24 selection:bg-[#FF6B2C]/30">
            {/* Background Gradients */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#FF6B2C]/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
            </div>

            <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/5 supports-[backdrop-filter]:bg-black/60">
                <div className="p-6 flex items-center justify-between">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-white/60 hover:text-white transition-colors group"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform">←</span>
                        <span className="text-sm font-medium">Voltar</span>
                    </button>

                    <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                        Menu
                    </h1>

                    <div className="w-10" /> {/* Spacer */}
                </div>
            </header>

            <main className="p-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {categorias.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => handleCategorySelect(cat.id)}
                            className="group aspect-square bg-[#C6A87C] hover:bg-[#B5966A] rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl text-center"
                        >
                            <div className="text-[#C6A87C] group-hover:scale-110 transition-transform duration-300">
                                <CategoryIcon name={cat.nome} className="w-16 h-16" />
                            </div>
                            <span className="font-medium text-white text-sm md:text-base leading-tight">
                                {cat.nome}
                            </span>
                        </button>
                    ))}
                </div>
            </main>

            {/* Floating Cart Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <button
                    onClick={() => router.push('/cart')}
                    className="bg-[#FF6B2C] hover:bg-[#FF5722] text-white p-4 rounded-full shadow-lg shadow-[#FF6B2C]/30 transition-all hover:scale-110 flex items-center justify-center"
                >
                    <span className="text-2xl">🛒</span>
                </button>
            </div>
        </div>
    );
}
