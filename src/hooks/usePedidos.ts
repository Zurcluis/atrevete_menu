import { useState } from 'react';

interface ItemPedido {
  prato_id: number;
  quantidade: number;
  observacoes?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  opcoes?: any[];
}

interface CriarPedidoParams {
  mesa_id: number;
  itens: ItemPedido[];
}

export function usePedidos() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function criarPedido(params: CriarPedidoParams) {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/pedidos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Erro ao criar pedido');
      }

      return data.data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao criar pedido';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  async function buscarPedidos(mesa_id?: number) {
    setLoading(true);
    setError(null);

    try {
      const url = mesa_id
        ? `/api/pedidos?mesa_id=${mesa_id}`
        : '/api/pedidos';

      const response = await fetch(url);
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Erro ao buscar pedidos');
      }

      return data.data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao buscar pedidos';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return {
    criarPedido,
    buscarPedidos,
    loading,
    error,
  };
}


