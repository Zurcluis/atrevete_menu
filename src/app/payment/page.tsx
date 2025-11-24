'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';
import { usePedidos } from '@/hooks/usePedidos';

export default function PaymentPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const { criarPedido, loading } = usePedidos();
  const [pedidoCriado, setPedidoCriado] = useState(false);
  const [pedidoId, setPedidoId] = useState<number | null>(null);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const mesaId = typeof window !== 'undefined'
    ? parseInt(localStorage.getItem('mesa_id') || '1')
    : 1;

  const handleFinalizarPedido = async () => {
    if (items.length === 0) {
      alert('Carrinho vazio!');
      return;
    }

    try {
      const itens = items.map((item) => ({
        prato_id: parseInt(item.id),
        quantidade: item.quantity,
        observacoes: '', // Removed item.name as observation, it's redundant
        opcoes: item.selectedOptions
      }));

      const resultado = await criarPedido({
        mesa_id: mesaId,
        itens,
      });

      setPedidoId(resultado.pedido_id);
      setPedidoCriado(true);

      setTimeout(() => {
        clearCart();
        router.push('/');
      }, 3000);
    } catch (error) {
      console.error('Erro ao criar pedido:', error);
      alert('Erro ao finalizar pedido. Tente novamente.');
    }
  };

  if (pedidoCriado) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-12 h-12 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-4">Pedido Confirmado!</h1>
          <p className="text-gray-400 mb-2">Pedido #{pedidoId}</p>
          <p className="text-gray-400 mb-6">
            Seu pedido foi enviado para a cozinha
          </p>
          <p className="text-sm text-gray-500">Redirecionando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pb-32">
      <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-white/10 p-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#FF6B2C] mb-4"
        >
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold">Finalizar Pedido</h1>
        <p className="text-gray-400 text-sm">Mesa {mesaId}</p>
      </header>

      <main className="p-4">
        <section className="mb-6">
          <h2 className="text-xl font-bold mb-4">Resumo do Pedido</h2>
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white/5 rounded-xl p-4 border border-white/10"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-400">
                      Quantidade: {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold text-[#FF6B2C]">
                    {(item.price * item.quantity).toFixed(2)}€
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white/5 rounded-xl p-4 border border-white/10 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400">Subtotal</span>
            <span>{total.toFixed(2)}€</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-white/10">
            <span className="text-lg font-bold">Total</span>
            <span className="text-2xl font-bold text-[#FF6B2C]">
              {total.toFixed(2)}€
            </span>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-bold mb-4">Método de Pagamento</h2>
          <div className="space-y-3">
            <div className="bg-white/5 rounded-xl p-4 border border-[#FF6B2C] cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border-2 border-[#FF6B2C] flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#FF6B2C]"></div>
                </div>
                <div>
                  <p className="font-semibold">Pagar no Balcão</p>
                  <p className="text-sm text-gray-400">
                    Efetue o pagamento após a refeição
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-[#0A0A0A]/95 backdrop-blur-sm border-t border-white/10">
        <button
          onClick={handleFinalizarPedido}
          disabled={loading || items.length === 0}
          className="w-full bg-[#FF6B2C] hover:bg-[#FF5722] disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-4 rounded-full transition-colors"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Processando...
            </span>
          ) : (
            `Confirmar Pedido • ${total.toFixed(2)}€`
          )}
        </button>
      </footer>
    </div>
  );
}
