import { useState, useEffect } from 'react';

interface Categoria {
  id: number;
  nome: string;
  ordem: number;
  total_pratos: number;
}

interface Prato {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  imagem: string | null;
  permitir_personalizar: boolean;
  pode_mostrar_na_mesa: boolean;
  configuracao?: unknown; // JSONB field for complex menu items
}

export function useMenu() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCategorias() {
      try {
        const response = await fetch('/api/menu');
        const data = await response.json();

        if (data.success) {
          setCategorias(data.data);
        } else {
          setError('Erro ao carregar categorias');
        }
      } catch (err) {
        setError('Erro de conexão');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchCategorias();
  }, []);

  return { categorias, loading, error };
}

export function usePratos(categoriaId: number | null) {
  const [pratos, setPratos] = useState<Prato[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!categoriaId) {
      setPratos([]);
      return;
    }

    async function fetchPratos() {
      setLoading(true);
      try {
        const response = await fetch(`/api/menu/${categoriaId}`);
        const data = await response.json();

        if (data.success) {
          setPratos(data.data);
        } else {
          setError('Erro ao carregar pratos');
        }
      } catch (err) {
        setError('Erro de conexão');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchPratos();
  }, [categoriaId]);

  return { pratos, loading, error };
}


