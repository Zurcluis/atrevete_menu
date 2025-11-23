'use client';

import { useMenu, usePratos } from '@/hooks/useMenu';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';

export default function MenuPage() {
  const router = useRouter();
  const { categorias, loading: loadingCategorias } = useMenu();
  const [categoriaAtiva, setCategoriaAtiva] = useState<number | null>(null);
  const { pratos, loading: loadingPratos } = usePratos(categoriaAtiva);
  const addItem = useCartStore((state) => state.addItem);

  const handleAdicionarAoCarrinho = (prato: {
    id: number;
    nome: string;
    preco: number;
    imagem: string | null;
  }) => {
    addItem({
      id: prato.id.toString(),
      name: prato.nome,
      price: prato.preco,
      quantity: 1,
      image: prato.imagem || '/menus/placeholder.png',
    });
  };

  if (loadingCategorias) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B2C] mx-auto mb-4"></div>
          <p className="text-white">Carregando menu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pb-20">
      <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-white/10">
        <div className="p-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-[#FF6B2C] mb-4"
          >
            ← Voltar
          </button>
          <h1 className="text-2xl font-bold">Menu Digital</h1>
          <p className="text-gray-400 text-sm">Escolha seus pratos favoritos</p>
        </div>

        <div className="overflow-x-auto px-4 pb-4 hide-scrollbar">
          <div className="flex gap-2">
            {categorias.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoriaAtiva(cat.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  categoriaAtiva === cat.id
                    ? 'bg-[#FF6B2C] text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat.nome} ({cat.total_pratos})
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="p-4">
        {!categoriaAtiva ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">
              Selecione uma categoria para ver os pratos
            </p>
          </div>
        ) : loadingPratos ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B2C] mx-auto mb-4"></div>
            <p className="text-gray-400">Carregando pratos...</p>
          </div>
        ) : pratos.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400">Nenhum prato disponível nesta categoria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pratos.map((prato) => (
              <div
                key={prato.id}
                className="bg-white/5 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-[#FF6B2C]/50 transition-all"
              >
                {prato.imagem && (
                  <div className="aspect-video w-full bg-white/5 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={prato.imagem}
                      alt={prato.nome}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-lg font-bold mb-2">{prato.nome}</h3>
                  {prato.descricao && (
                    <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                      {prato.descricao}
                    </p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-[#FF6B2C]">
                      {prato.preco.toFixed(2)}€
                    </span>
                    <button
                      onClick={() => handleAdicionarAoCarrinho(prato)}
                      className="bg-[#FF6B2C] hover:bg-[#FF5722] px-4 py-2 rounded-full text-sm font-semibold transition-colors"
                    >
                      Adicionar
                    </button>
                  </div>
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
