'use client';

import { useState, useEffect, useCallback, use } from 'react';
import { useRouter } from 'next/navigation';

interface ItemPedido {
    id: number;
    nome: string;
    quantidade: number;
    preco: number;
    notas: string | null;
}

interface Pedido {
    id: number;
    estado: string;
    total: number;
    tempo_minutos: number;
    created_at: string;
    itens: ItemPedido[] | null;
    tempo_estimado?: number;
    pagamento_pedido?: boolean;
}

const ESTADOS = ['enviado', 'em_preparacao', 'servido', 'pago'];

const estadoInfo: Record<string, { icon: string; label: string; desc: string }> = {
    rascunho: {
        icon: '📝',
        label: 'Rascunho',
        desc: 'Pedido ainda não enviado'
    },
    enviado: {
        icon: '📤',
        label: 'Recebido',
        desc: 'O restaurante recebeu o seu pedido'
    },
    em_preparacao: {
        icon: '👨‍🍳',
        label: 'Preparando',
        desc: 'O chef está preparando o seu pedido'
    },
    servido: {
        icon: '🍽️',
        label: 'Servido',
        desc: 'Bom apetite!'
    },
    pago: {
        icon: '✓',
        label: 'Finalizado',
        desc: 'Obrigado pela visita!'
    },
};

export default function AcompanhamentoPedido({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [pedido, setPedido] = useState<Pedido | null>(null);
    const [loading, setLoading] = useState(true);
    const [tempoRestante, setTempoRestante] = useState(0);
    const [pedindoConta, setPedindoConta] = useState(false);

    const fetchPedido = useCallback(async () => {
        try {
            const response = await fetch(`/api/pedidos/${id}`);
            const data = await response.json();

            if (data.success) {
                setPedido(data.data);

                const tempoEstimado = data.data.tempo_estimado || 15;
                const tempoPassado = data.data.tempo_minutos || 0;
                const restante = Math.max(0, tempoEstimado - tempoPassado);
                setTempoRestante(restante);
            }
        } catch (error) {
            console.error('Erro ao buscar pedido:', error);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchPedido();
        const interval = setInterval(fetchPedido, 5000);
        return () => clearInterval(interval);
    }, [fetchPedido]);

    useEffect(() => {
        if (tempoRestante > 0) {
            const timer = setInterval(() => {
                setTempoRestante(prev => Math.max(0, prev - 1 / 60));
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [tempoRestante]);

    const handlePedirConta = async () => {
        if (!pedido || pedindoConta) return;

        setPedindoConta(true);
        try {
            const response = await fetch(`/api/pedidos/${pedido.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pagamento_pedido: true })
            });

            if (response.ok) {
                // Update local state
                setPedido(prev => prev ? { ...prev, pagamento_pedido: true } : null);
            }
        } catch (error) {
            console.error('Erro ao pedir conta:', error);
        } finally {
            setPedindoConta(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full border-4 border-[#D4A03A]/20 border-t-[#D4A03A] animate-spin mx-auto" />
                    <p className="text-white/50 font-medium animate-pulse">A carregar pedido...</p>
                </div>
            </div>
        );
    }

    if (!pedido) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white p-6">
                <div className="text-center space-y-6 animate-fade-in-up">
                    <span className="text-6xl">😕</span>
                    <p className="text-white/60 text-lg">Pedido não encontrado</p>
                    <button
                        onClick={() => router.push('/menu')}
                        className="btn-gold px-8 py-4"
                    >
                        Voltar ao Menu
                    </button>
                </div>
            </div>
        );
    }

    const estadoAtual = pedido.estado;
    const indexEstadoAtual = ESTADOS.indexOf(estadoAtual);
    const progresso = estadoAtual === 'pago' ? 100 : ((indexEstadoAtual + 1) / ESTADOS.length) * 100;
    const info = estadoInfo[estadoAtual] || estadoInfo.enviado;

    return (
        <div className="min-h-screen text-white">
            {/* Header */}
            <header className="header-glass safe-area-top">
                <div className="flex items-center justify-between max-w-lg mx-auto px-5 py-4">
                    <button
                        onClick={() => router.push('/menu')}
                        className="btn-icon"
                        aria-label="Menu"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>
                    <h1 className="font-bold text-lg">Pedido #{pedido.id}</h1>
                    <div className="w-12" />
                </div>
            </header>

            <main className="max-w-lg mx-auto px-5 py-8">
                {/* Status Principal */}
                <div className="text-center mb-10 animate-fade-in-up" style={{ opacity: 0 }}>
                    <div className="text-7xl mb-5">
                        {info.icon}
                    </div>
                    <h2 className="text-3xl font-bold text-gradient-gold mb-2">
                        {info.label}
                    </h2>
                    <p className="text-white/50">{info.desc}</p>
                </div>

                {/* Progress Steps */}
                <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '100ms', opacity: 0 }}>
                    <div className="flex justify-between items-center mb-4">
                        {ESTADOS.map((estado, index) => {
                            const isActive = index <= indexEstadoAtual;
                            const isCurrent = estado === estadoAtual;
                            const stateInfo = estadoInfo[estado];

                            return (
                                <div
                                    key={estado}
                                    className={`flex flex-col items-center transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-30'}`}
                                >
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl transition-all duration-500 ${isCurrent
                                        ? 'bg-gradient-to-br from-[#D4A03A] to-[#C87533] scale-110 shadow-lg shadow-[#D4A03A]/40'
                                        : isActive
                                            ? 'bg-emerald-500/20 border-2 border-emerald-500'
                                            : 'glass-card'
                                        }`}>
                                        {isActive && !isCurrent ? (
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        ) : stateInfo.icon}
                                    </div>
                                    <span className="text-[10px] mt-2 text-center max-w-[50px] font-medium text-white/50">
                                        {stateInfo.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{
                                width: `${progresso}%`,
                                background: 'linear-gradient(90deg, #D4A03A 0%, #E8B84A 50%, #D4A03A 100%)'
                            }}
                        />
                    </div>
                </div>

                {/* Tempo Estimado */}
                {estadoAtual !== 'servido' && estadoAtual !== 'pago' && (
                    <div className="glass-card p-6 mb-6 text-center animate-fade-in-up" style={{ animationDelay: '150ms', opacity: 0 }}>
                        <p className="text-white/50 text-sm font-medium uppercase tracking-wider mb-3">Tempo Estimado</p>
                        <div className="flex items-baseline justify-center gap-2">
                            <span className="text-5xl font-bold text-gradient-gold">
                                {Math.ceil(tempoRestante)}
                            </span>
                            <span className="text-white/40 text-lg">min</span>
                        </div>

                        {/* Time progress bar */}
                        <div className="mt-5 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div
                                className="h-full rounded-full transition-all duration-1000"
                                style={{
                                    width: `${Math.max(0, 100 - (tempoRestante / 15) * 100)}%`,
                                    background: 'linear-gradient(90deg, #D4A03A 0%, #E8B84A 100%)'
                                }}
                            />
                        </div>
                    </div>
                )}

                {/* Lista de Itens */}
                <div className="glass-card p-5 mb-6 animate-fade-in-up" style={{ animationDelay: '200ms', opacity: 0 }}>
                    <h3 className="font-bold mb-4 text-white/70 uppercase text-sm tracking-wider">O teu Pedido</h3>
                    <div className="space-y-3">
                        {pedido.itens?.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-start py-3 border-b border-white/5 last:border-0">
                                <div className="flex items-start gap-3">
                                    <span className="badge-gold">{item.quantidade}x</span>
                                    <div>
                                        <span className="font-medium">{item.nome}</span>
                                        {item.notas && (
                                            <p className="text-xs text-white/40 mt-1">📝 {item.notas}</p>
                                        )}
                                    </div>
                                </div>
                                <span className="text-white/50 font-medium">€{(item.preco * item.quantidade).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-white/10 mt-4 pt-4 flex justify-between items-center">
                        <span className="text-white/50 font-medium">Total</span>
                        <span className="text-2xl font-bold text-gradient-gold">€{pedido.total.toFixed(2)}</span>
                    </div>
                </div>

                {/* Status Messages */}
                {estadoAtual === 'em_preparacao' && (
                    <div className="glass-card-gold p-6 text-center animate-pulse">
                        <p className="text-[#D4A03A] font-bold text-lg">👨‍🍳 A preparar o seu pedido!</p>
                        <p className="text-white/50 text-sm mt-2">O chef está a trabalhar na sua refeição</p>
                    </div>
                )}

                {estadoAtual === 'servido' && (
                    <div className="glass-card p-6 text-center border-emerald-500/30 animate-fade-in-up" style={{ opacity: 0 }}>
                        <p className="text-emerald-400 font-bold text-xl">🍽️ Bom apetite!</p>
                        <p className="text-white/50 text-sm mt-2 mb-6">Esperamos que aprecie a sua refeição</p>

                        {pedido.pagamento_pedido ? (
                            <div className="glass-card-gold p-4 mb-4">
                                <p className="text-[#D4A03A] font-bold flex items-center justify-center gap-2">
                                    <svg className="animate-pulse" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M12 6v6l4 2" />
                                    </svg>
                                    Pedido de conta enviado
                                </p>
                                <p className="text-white/60 text-xs mt-1">A equipa irá trazer a conta em breve</p>
                            </div>
                        ) : (
                            <button
                                onClick={handlePedirConta}
                                disabled={pedindoConta}
                                className="btn-gold px-8 py-4 mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {pedindoConta ? (
                                    <>
                                        <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-white animate-spin inline-block mr-2" />
                                        A enviar...
                                    </>
                                ) : (
                                    '💰 Pedir Conta'
                                )}
                            </button>
                        )}

                        <button
                            onClick={() => router.push('/menu')}
                            className="btn-glass px-8 py-4"
                        >
                            Fazer Novo Pedido
                        </button>
                    </div>
                )}

                {estadoAtual === 'pago' && (
                    <div className="glass-card p-6 text-center animate-fade-in-up" style={{ opacity: 0 }}>
                        <p className="text-white font-bold text-xl">Obrigado pela visita! 🙏</p>
                        <p className="text-white/50 text-sm mt-2 mb-6">Esperamos vê-lo novamente em breve</p>

                        <a
                            href="https://maps.app.goo.gl/zBdgKPDBcqMfTk257"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-card-gold p-4 mb-4 block hover:scale-[1.02] transition-transform"
                        >
                            <div className="flex items-center justify-center gap-2 mb-1">
                                <span className="text-xl">⭐</span>
                                <span className="font-bold text-[#D4A03A]">Avalie-nos no Google</span>
                            </div>
                            <p className="text-white/60 text-xs">A sua opinião é muito importante para nós!</p>
                        </a>

                        <button
                            onClick={() => router.push('/menu')}
                            className="btn-gold px-8 py-4 w-full"
                        >
                            Ver Menu
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
