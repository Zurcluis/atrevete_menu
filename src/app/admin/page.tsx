'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

interface ItemPedido {
    id: number;
    nome: string;
    quantidade: number;
    preco: number;
    notas: string | null;
}

interface Pedido {
    id: number;
    mesa_id: number | null;
    mesa_codigo: string | null;
    estado: string;
    total: number;
    notas: string | null;
    tempo_minutos: number;
    created_at: string;
    itens: ItemPedido[] | null;
    pagamento_pedido?: boolean;
}

interface Stats {
    mesas_livres: number;
    mesas_ocupadas: number;
    pedidos_hoje: number;
    faturamento_hoje: number;
}

const estadoCores: Record<string, { bg: string; border: string; text: string; label: string }> = {
    rascunho: { bg: 'bg-gray-500/20', border: 'border-gray-500/50', text: 'text-gray-400', label: '📝 Rascunho' },
    enviado: { bg: 'bg-amber-500/20', border: 'border-amber-500/50', text: 'text-amber-400', label: '🔔 Novo Pedido' },
    em_preparacao: { bg: 'bg-orange-500/20', border: 'border-orange-500/50', text: 'text-orange-400', label: '👨‍🍳 Preparando' },
    servido: { bg: 'bg-emerald-500/20', border: 'border-emerald-500/50', text: 'text-emerald-400', label: '🍽️ Servido' },
    pago: { bg: 'bg-gray-500/20', border: 'border-gray-500/50', text: 'text-gray-400', label: '💰 Pago' },
};

export default function AdminDashboard() {
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        try {
            const pedidosRes = await fetch('/api/pedidos');
            if (pedidosRes.ok) {
                const pedidosData = await pedidosRes.json();
                if (pedidosData.success) {
                    setPedidos(pedidosData.data);
                }
            }
        } catch (error) {
            console.error('Erro ao carregar pedidos:', error);
        }

        try {
            const statsRes = await fetch('/api/admin/estatisticas/resumo');
            if (statsRes.ok) {
                const statsData = await statsRes.json();
                if (statsData.success) {
                    setStats(statsData.data);
                }
            }
        } catch (error) {
            console.error('Erro ao carregar estatísticas:', error);
        }

        setLoading(false);
    }, []);

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
    }, [fetchData]);

    const handleStatusChange = async (pedidoId: number, novoEstado: string) => {
        try {
            await fetch(`/api/pedidos/${pedidoId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ estado: novoEstado })
            });
            fetchData();
        } catch (error) {
            console.error('Erro ao atualizar pedido:', error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full border-4 border-[#D4A03A]/20 border-t-[#D4A03A] animate-spin mx-auto" />
                    <p className="text-white/50 font-medium animate-pulse">A carregar dashboard...</p>
                </div>
            </div>
        );
    }

    const pedidosNovos = pedidos.filter(p => p.estado === 'enviado');
    const pedidosEmPreparacao = pedidos.filter(p => p.estado === 'em_preparacao');

    return (
        <div className="min-h-screen text-white">
            <header className="header-glass sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-5 py-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold">
                            <span className="text-gradient-gold">Atreve-te</span>
                            <span className="text-white/60 ml-2 text-lg font-normal">Admin</span>
                        </h1>
                        <nav className="flex gap-3">
                            <Link href="/admin" className="btn-gold px-4 py-2 text-sm">
                                Dashboard
                            </Link>
                            <Link href="/admin/cardapio" className="btn-glass px-4 py-2 text-sm">
                                Cardápio
                            </Link>
                            <Link href="/admin/estatisticas" className="btn-glass px-4 py-2 text-sm">
                                Estatísticas
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-5 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className={`glass-card p-5 ${pedidosNovos.length > 0 ? 'glass-card-gold animate-pulse' : ''}`}>
                        <p className="text-amber-400 text-sm font-medium">🔔 Novos Pedidos</p>
                        <p className="text-3xl font-bold text-white mt-2">{pedidosNovos.length}</p>
                    </div>
                    <div className="glass-card p-5 border-orange-500/20">
                        <p className="text-orange-400 text-sm font-medium">👨‍🍳 Em Preparação</p>
                        <p className="text-3xl font-bold text-white mt-2">{pedidosEmPreparacao.length}</p>
                    </div>
                    <div className="glass-card p-5">
                        <p className="text-blue-400 text-sm font-medium">📊 Pedidos Hoje</p>
                        <p className="text-3xl font-bold text-white mt-2">{stats?.pedidos_hoje || 0}</p>
                    </div>
                    <div className="glass-card-gold p-5">
                        <p className="text-[#D4A03A] text-sm font-medium">💰 Faturamento</p>
                        <p className="text-3xl font-bold text-gradient-gold mt-2">€{stats?.faturamento_hoje?.toFixed(2) || '0.00'}</p>
                    </div>
                </div>

                {/* Pedidos Header */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold">Pedidos Ativos</h2>
                    <button
                        onClick={fetchData}
                        className="btn-glass px-4 py-2 text-sm flex items-center gap-2"
                    >
                        🔄 Atualizar
                    </button>
                </div>

                {/* Pedidos Grid */}
                {pedidos.length === 0 ? (
                    <div className="text-center py-16 glass-card">
                        <p className="text-5xl mb-4">🍽️</p>
                        <p className="text-white/50 text-lg">Nenhum pedido ativo</p>
                        <p className="text-white/30 text-sm mt-2">Os novos pedidos aparecerão aqui automaticamente</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {pedidos.map((pedido) => {
                            const estado = estadoCores[pedido.estado] || estadoCores.enviado;

                            return (
                                <div
                                    key={pedido.id}
                                    className={`glass-card p-5 transition-all ${pedido.estado === 'enviado' ? 'ring-2 ring-amber-500/50 animate-pulse' : ''
                                        } ${pedido.pagamento_pedido ? 'ring-2 ring-[#D4A03A] shadow-lg shadow-[#D4A03A]/20' : ''
                                        }`}
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <h3 className="font-bold text-lg">Pedido #{pedido.id}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className={`text-sm font-medium px-2 py-0.5 rounded-lg ${
                                                    pedido.mesa_codigo 
                                                        ? 'bg-[#D4A03A]/20 text-[#D4A03A]' 
                                                        : 'bg-white/10 text-white/40'
                                                }`}>
                                                    🪑 {pedido.mesa_codigo || 'Sem mesa'}
                                                </span>
                                                <span className="text-white/40 text-sm">
                                                    ⏱️ {pedido.tempo_minutos} min
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2 items-end">
                                            <span className={`text-xs px-3 py-1.5 rounded-full ${estado.bg} ${estado.text} font-bold border ${estado.border}`}>
                                                {estado.label}
                                            </span>
                                            {pedido.pagamento_pedido && pedido.estado === 'servido' && (
                                                <span className="text-xs px-3 py-1.5 rounded-full bg-[#D4A03A]/20 text-[#D4A03A] font-bold border border-[#D4A03A]/50 animate-pulse flex items-center gap-1">
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                        <circle cx="12" cy="12" r="10" />
                                                        <path d="M12 6v6l4 2" />
                                                    </svg>
                                                    💰 CONTA PEDIDA
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Itens do Pedido */}
                                    <div className="bg-black/40 rounded-xl p-4 mb-4 max-h-56 overflow-y-auto">
                                        {pedido.itens && pedido.itens.length > 0 ? (
                                            pedido.itens.map((item, idx) => (
                                                <div key={idx} className="py-2 border-b border-white/10 last:border-0">
                                                    <div className="flex justify-between">
                                                        <span className="font-medium">
                                                            <span className="text-[#D4A03A] font-bold mr-2">{item.quantidade}x</span>
                                                            {item.nome}
                                                        </span>
                                                        <span className="text-white/50">€{(item.preco * item.quantidade).toFixed(2)}</span>
                                                    </div>
                                                    {item.notas && (
                                                        <div className="mt-1 text-xs text-amber-400/80 bg-amber-500/10 px-2 py-1 rounded">
                                                            📝 {item.notas}
                                                        </div>
                                                    )}
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-white/30 text-sm text-center py-2">Sem itens</p>
                                        )}
                                    </div>

                                    {/* Notas Gerais do Pedido */}
                                    {pedido.notas && (
                                        <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 mb-4">
                                            <p className="text-purple-400 text-xs font-bold mb-1">📋 Notas do Cliente:</p>
                                            <p className="text-white/80 text-sm">{pedido.notas}</p>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                                        <span className="text-[#D4A03A] font-bold text-xl">€{pedido.total.toFixed(2)}</span>

                                        <div className="flex gap-2">
                                            {pedido.estado === 'enviado' && (
                                                <button
                                                    onClick={() => handleStatusChange(pedido.id, 'em_preparacao')}
                                                    className="bg-orange-500 hover:bg-orange-600 text-white text-sm py-2 px-4 rounded-xl transition-colors font-medium"
                                                >
                                                    👨‍🍳 Preparar
                                                </button>
                                            )}
                                            {pedido.estado === 'em_preparacao' && (
                                                <button
                                                    onClick={() => handleStatusChange(pedido.id, 'servido')}
                                                    className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm py-2 px-4 rounded-xl transition-colors font-medium"
                                                >
                                                    🍽️ Servir
                                                </button>
                                            )}
                                            {pedido.estado === 'servido' && (
                                                <button
                                                    onClick={() => handleStatusChange(pedido.id, 'pago')}
                                                    className="bg-gray-500 hover:bg-gray-600 text-white text-sm py-2 px-4 rounded-xl transition-colors font-medium"
                                                >
                                                    💰 Pago
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}
