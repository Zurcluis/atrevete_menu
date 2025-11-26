'use client';

import React, { useState, useRef } from 'react';

interface TableSelectorProps {
    onSubmit: (code: string) => void;
}

export const TableSelector: React.FC<TableSelectorProps> = ({ onSubmit }) => {
    const [code, setCode] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const value = inputRef.current?.value || code;
        if (value.trim()) {
            onSubmit(value.trim());
        }
    };

    return (
        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <div className="text-center mb-6">
                <p className="text-white/60 text-base">Para começar, escolhe a tua mesa</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                    <label 
                        htmlFor="table-number" 
                        className="text-sm text-white/50 uppercase tracking-wider font-semibold"
                    >
                        Número da Mesa
                    </label>
                    <input
                        ref={inputRef}
                        id="table-number"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]+"
                        value={code}
                        onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="Ex: 1, 2, 3..."
                        className="input-glass text-xl font-semibold text-center"
                        autoComplete="off"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn-gold w-full py-5 text-lg"
                >
                    Ver Menu
                </button>
            </form>
        </div>
    );
};
