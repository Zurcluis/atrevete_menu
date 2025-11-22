import React, { useState } from 'react';
import { Button } from './Button';
import { Card } from './Card';

interface TableSelectorProps {
    onSubmit: (code: string) => void;
}

export const TableSelector: React.FC<TableSelectorProps> = ({ onSubmit }) => {
    const [code, setCode] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (code) {
            onSubmit(code);
        }
    };

    return (
        <Card className="w-full max-w-md mx-auto p-6 flex flex-col gap-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gradient mb-2">Bem-vindo!</h2>
                <p className="text-[var(--atreve-text-muted)]">Para começar, escolhe a tua mesa.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <label className="text-sm text-[var(--atreve-text-muted)] uppercase tracking-wider">Número da Mesa</label>
                    <input
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value.toUpperCase())}
                        placeholder="Ex: 1"
                        className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] rounded-xl p-4 text-[var(--atreve-text-main)] placeholder-gray-600 focus:outline-none focus:border-[var(--atreve-primary)] transition-colors"
                        required
                    />
                </div>

                <Button
                    type="submit"
                    fullWidth
                    disabled={!code}
                    className={!code ? 'opacity-50 cursor-not-allowed' : ''}
                >
                    Ver Menu
                </Button>
            </form>
        </Card>
    );
};
