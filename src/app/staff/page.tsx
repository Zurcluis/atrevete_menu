'use client';

import { useStore } from '@/store/store';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { TableStatus } from '@/types';
import clsx from 'clsx';

export default function StaffPage() {
    const { tables, orders, updateTableStatus } = useStore();

    const getOrderForTable = (tableId: string) => {
        return orders.find(o => o.mesaId === tableId && o.estado !== 'pago');
    };

    const handleStatusChange = (tableId: string, newStatus: TableStatus) => {
        updateTableStatus(tableId, newStatus);
    };

    return (
        <div className="min-h-screen p-6 pb-20">
            <h1 className="text-2xl font-bold text-gradient mb-6">Painel Staff</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tables.map(table => {
                    const activeOrder = getOrderForTable(table.id);

                    return (
                        <Card key={table.id} className="flex flex-col gap-4">
                            <div className="flex justify-between items-center border-b border-[var(--glass-border)] pb-2">
                                <h3 className="text-xl font-bold text-[var(--atreve-text-main)]">{table.codigo}</h3>
                                <span className={clsx(
                                    'px-2 py-1 rounded-full text-xs font-bold uppercase',
                                    table.estado === 'livre' ? 'bg-green-500/20 text-green-400' :
                                        table.estado === 'rascunho' ? 'bg-gray-500/20 text-gray-400' :
                                            table.estado === 'enviado' ? 'bg-yellow-500/20 text-yellow-400' :
                                                table.estado === 'em_preparacao' ? 'bg-orange-500/20 text-orange-400' :
                                                    table.estado === 'servido' ? 'bg-blue-500/20 text-blue-400' :
                                                        'bg-purple-500/20 text-purple-400'
                                )}>
                                    {table.estado.replace('_', ' ')}
                                </span>
                            </div>

                            {activeOrder ? (
                                <div className="flex flex-col gap-3">
                                    {/* Order Details List */}
                                    <div className="flex flex-col gap-1 max-h-40 overflow-y-auto pr-1">
                                        {activeOrder.itens.map((item, idx) => (
                                            <div key={idx} className="flex justify-between text-sm">
                                                <span className="text-[var(--atreve-text-main)]">
                                                    <span className="text-[var(--atreve-primary)] font-bold mr-1">{item.quantidade}x</span>
                                                    {item.nomePrato}
                                                </span>
                                                <span className="text-[var(--atreve-text-muted)]">€{item.precoUnitario.toFixed(2)}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="h-px bg-[var(--glass-border)]" />

                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-[var(--atreve-text-muted)]">Total</span>
                                        <span className="font-bold text-[var(--atreve-primary)]">€{activeOrder.total.toFixed(2)}</span>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {table.estado === 'enviado' && (
                                            <Button
                                                variant="primary"
                                                className="text-xs py-1 px-3 flex-1"
                                                onClick={() => handleStatusChange(table.id, 'em_preparacao')}
                                            >
                                                Em Prep
                                            </Button>
                                        )}
                                        {table.estado === 'em_preparacao' && (
                                            <Button
                                                variant="primary"
                                                className="text-xs py-1 px-3 flex-1"
                                                onClick={() => handleStatusChange(table.id, 'servido')}
                                            >
                                                Servir
                                            </Button>
                                        )}
                                        {table.estado === 'servido' && (
                                            <Button
                                                variant="secondary"
                                                className="text-xs py-1 px-3 flex-1"
                                                onClick={() => handleStatusChange(table.id, 'pago')}
                                            >
                                                Pago
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-sm text-[var(--atreve-text-muted)] italic py-4 text-center">
                                    Mesa Livre / Sem pedido
                                </div>
                            )}
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
