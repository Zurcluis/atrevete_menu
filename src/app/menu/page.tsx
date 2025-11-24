'use client';

import { useMenu, usePratos } from '@/hooks/useMenu';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';

export default function MenuPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { categorias, loading: loadingCategorias } = useMenu();
  const [categoriaAtiva, setCategoriaAtiva] = useState<number | null>(null);
  const { pratos, loading: loadingPratos } = usePratos(categoriaAtiva);
  const addItem = useCartStore((state) => state.addItem);

  // Set active category from URL parameter on mount
  useEffect(() => {
    const categoriaParam = searchParams.get('categoria');
    if (categoriaParam) {
      setCategoriaAtiva(parseInt(categoriaParam));
    }
  }, [searchParams]);

  const handleAdicionarAoCarrinho = (prato: {
    id: number;
    nome: string;
    preco: number;
    imagem: string | null;
    configuracao?: unknown;
  }) => {
    // If item has configuration (complex menu item), navigate to product builder
    if (prato.configuracao) {
      router.push(`/produto/${prato.id}`);
      return;
    }

    // Simple item - add directly to cart
    addItem({
      id: prato.id.toString(),
      name: prato.nome,
      price: prato.preco,
      quantity: 1,
      image: prato.imagem || '/menus/placeholder.png',
    });

    // Show confirmation and redirect to cart
    router.push('/cart');
  };

  if (loadingCategorias) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B2C] mx-auto"></div>
          <p className="text-white/60 font-medium animate-pulse">Carregando menu...</p>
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
        <div className="p-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-6 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span className="text-sm font-medium">Voltar</span>
          </button>

          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              Menu Digital
            </h1>
            <p className="text-white/40 text-sm font-medium">
              Experiência gastronômica única
            </p>
          </div>
        </div>

        <div className="overflow-x-auto px-6 pb-6 hide-scrollbar">
          <div className="flex gap-3">
            {categorias.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoriaAtiva(cat.id)}
                className={`px-5 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 font-medium text-sm border ${categoriaAtiva === cat.id
                  ? 'bg-[#FF6B2C] text-white border-[#FF6B2C] shadow-[0_0_20px_rgba(255,107,44,0.3)]'
                  : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10 hover:border-white/10'
                  }`}
              >
                {cat.nome}
                <span className={`ml-2 text-xs ${categoriaAtiva === cat.id ? 'text-white/80' : 'text-white/40'}`}>
                  {cat.total_pratos}
                </span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="p-6 relative z-10">
        {!categoriaAtiva ? (
          <div className="flex flex-col items-center justify-center py-32 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <span className="text-2xl">🍽️</span>
            </div>
            <p className="text-white/40 text-lg font-medium">
              Selecione uma categoria acima<br />para explorar nosso menu
            </p>
          </div>
        ) : loadingPratos ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#FF6B2C]"></div>
            <p className="text-white/40 font-medium">Preparando pratos...</p>
          </div>
        ) : pratos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <span className="text-2xl">😔</span>
            </div>
            <p className="text-white/40 text-lg font-medium">
              Nenhum prato disponível<br />nesta categoria no momento
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pratos.map((prato) => (
              <div
                key={prato.id}
                className="group bg-white/5 rounded-3xl overflow-hidden backdrop-blur-md border border-white/5 hover:border-white/10 transition-all duration-300 hover:bg-white/[0.07] hover:scale-[1.02] hover:shadow-2xl"
              >
                <div className="aspect-[4/3] w-full bg-white/5 relative overflow-hidden">
                  {prato.imagem ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={prato.imagem}
                      alt={prato.nome}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/5 to-white/0">
                      <span className="text-4xl opacity-20">✨</span>
                    </div>
                  )}

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60" />

                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="text-2xl font-bold text-white tracking-tight drop-shadow-lg">
                      {prato.preco.toFixed(2)}€
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-[#FF6B2C] transition-colors">
                      {prato.nome}
                    </h3>
                    {prato.descricao && (
                      <p className="text-sm text-white/50 leading-relaxed line-clamp-2">
                        {prato.descricao}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => handleAdicionarAoCarrinho(prato)}
                    className="w-full bg-white/10 hover:bg-[#FF6B2C] text-white py-3.5 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group/btn border border-white/5 hover:border-[#FF6B2C]"
                  >
                    <span>Adicionar ao Pedido</span>
                    <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
