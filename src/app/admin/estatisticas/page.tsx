'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

interface EstatisticasGerais {
    prato_mais_vendido: { nome: string; quantidade: number } | null;
    hora_maior_movimento: { hora: number; pedidos: number } | null;
    media_gasto_mesa: number;
    tempo_medio: { sentar_pedir: number; pedir_pagar: number };
    total_pedidos_semana: number;
    faturamento_semana: number;
}

interface VendasDia {
    data: string;
    pedidos: number;
    faturamento: number;
}

export default function EstatisticasPage() {
    const [stats, setStats] = useState<EstatisticasGerais | null>(null);
    const [vendasSemana, setVendasSemana] = useState<VendasDia[]>([]);
    const [loading, setLoading] = useState(true);
    const [periodo, setPeriodo] = useState<'hoje' | 'semana' | 'mes'>('semana');

    const fetchData = useCallback(async () => {
        try {
            const [statsRes, vendasRes] = await Promise.all([
                fetch(`/api/admin/estatisticas?periodo=${periodo}`),
                fetch(`/api/admin/estatisticas/vendas?periodo=${periodo}`)
            ]);

            const statsData = await statsRes.json();
            const vendasData = await vendasRes.json();

            if (statsData.success) setStats(statsData.data);
            if (vendasData.success) setVendasSemana(vendasData.data);
        } catch (error) {
            console.error('Erro ao carregar estatísticas:', error);
        } finally {
            setLoading(false);
        }
    }, [periodo]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B2C]"></div>
            </div>
        );
    }

    const maxFaturamento = Math.max(...vendasSemana.map(v => v.faturamento), 1);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold">
                            <span className="text-[#FF6B2C]">Atreve-te</span> Admin
                        </h1>
                        <nav className="flex gap-4">
                            <Link href="/admin" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
                                Dashboard
                            </Link>
                            <Link href="/admin/cardapio" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
                                Cardápio
                            </Link>
                            <Link href="/admin/estatisticas" className="px-4 py-2 bg-[#FF6B2C] rounded-lg text-sm font-medium">
                                Estatísticas
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Filtro de Período */}
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-bold">Estatísticas</h2>
                    <div className="flex gap-2">
                        {(['hoje', 'semana', 'mes'] as const).map((p) => (
                            <button
                                key={p}
                                onClick={() => setPeriodo(p)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    periodo === p
                                        ? 'bg-[#FF6B2C] text-white'
                                        : 'bg-white/10 hover:bg-white/20'
                                }`}
                            >
                                {p === 'hoje' ? 'Hoje' : p === 'semana' ? 'Semana' : 'Mês'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cards de Métricas */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-[#FF6B2C]/10 border border-[#FF6B2C]/20 rounded-2xl p-5">
                        <p className="text-[#FF6B2C] text-sm font-medium">Prato Mais Vendido</p>
                        <p className="text-xl font-bold text-white mt-1 truncate">
                            {stats?.prato_mais_vendido?.nome || '-'}
                        </p>
                        <p className="text-white/50 text-sm">
                            {stats?.prato_mais_vendido?.quantidade || 0} vendas
                        </p>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5">
                        <p className="text-blue-400 text-sm font-medium">Hora Pico</p>
                        <p className="text-xl font-bold text-white mt-1">
                            {stats?.hora_maior_movimento?.hora !== undefined 
                                ? `${stats.hora_maior_movimento.hora}h - ${stats.hora_maior_movimento.hora + 1}h`
                                : '-'
                            }
                        </p>
                        <p className="text-white/50 text-sm">
                            {stats?.hora_maior_movimento?.pedidos || 0} pedidos
                        </p>
                    </div>

                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5">
                        <p className="text-emerald-400 text-sm font-medium">Média por Mesa</p>
                        <p className="text-xl font-bold text-white mt-1">
                            €{(stats?.media_gasto_mesa || 0).toFixed(2)}
                        </p>
                        <p className="text-white/50 text-sm">por pedido</p>
                    </div>

                    <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-5">
                        <p className="text-purple-400 text-sm font-medium">Tempo Médio</p>
                        <p className="text-xl font-bold text-white mt-1">
                            {stats?.tempo_medio?.sentar_pedir || 0} min
                        </p>
                        <p className="text-white/50 text-sm">sentar → pedir</p>
                    </div>
                </div>

                {/* Resumo do Período */}
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-lg font-bold mb-4">Total de Pedidos</h3>
                        <p className="text-4xl font-bold text-[#FF6B2C]">
                            {stats?.total_pedidos_semana || 0}
                        </p>
                        <p className="text-white/50 mt-1">pedidos no período</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-lg font-bold mb-4">Faturamento</h3>
                        <p className="text-4xl font-bold text-emerald-400">
                            €{(stats?.faturamento_semana || 0).toFixed(2)}
                        </p>
                        <p className="text-white/50 mt-1">no período</p>
                    </div>
                </div>

                {/* Gráfico de Vendas */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="text-lg font-bold mb-6">Vendas por Dia</h3>
                    <div className="flex items-end gap-2 h-48">
                        {vendasSemana.map((dia) => (
                            <div key={dia.data} className="flex-1 flex flex-col items-center gap-2">
                                <div 
                                    className="w-full bg-[#FF6B2C] rounded-t-lg transition-all hover:bg-[#FF5722]"
                                    style={{ 
                                        height: `${(dia.faturamento / maxFaturamento) * 100}%`,
                                        minHeight: dia.faturamento > 0 ? '8px' : '2px'
                                    }}
                                />
                                <div className="text-center">
                                    <p className="text-xs text-white/50">
                                        {new Date(dia.data).toLocaleDateString('pt-PT', { weekday: 'short' })}
                                    </p>
                                    <p className="text-xs font-medium">€{dia.faturamento.toFixed(0)}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {vendasSemana.length === 0 && (
                        <div className="text-center py-12 text-white/50">
                            <p>Sem dados para o período selecionado</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

