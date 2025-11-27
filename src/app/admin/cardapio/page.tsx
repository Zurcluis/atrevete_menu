'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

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
    categoria_id: number;
    categoria_nome: string;
}

export default function CardapioAdmin() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [pratos, setPratos] = useState<Prato[]>([]);
    const [selectedCategoria, setSelectedCategoria] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const [editingPrato, setEditingPrato] = useState<Prato | null>(null);
    const [showModal, setShowModal] = useState(false);

    const fetchData = useCallback(async () => {
        try {
            const categoriasRes = await fetch('/api/menu');
            const categoriasData = await categoriasRes.json();
            if (categoriasData.success) {
                setCategorias(categoriasData.data);
                if (!selectedCategoria && categoriasData.data.length > 0) {
                    setSelectedCategoria(categoriasData.data[0].id);
                }
            }
        } catch (error) {
            console.error('Erro ao carregar categorias:', error);
        } finally {
            setLoading(false);
        }
    }, [selectedCategoria]);

    const fetchPratos = useCallback(async () => {
        if (!selectedCategoria) return;
        try {
            const res = await fetch(`/api/admin/pratos?categoria=${selectedCategoria}`);
            const data = await res.json();
            if (data.success) {
                setPratos(data.data);
            }
        } catch (error) {
            console.error('Erro ao carregar pratos:', error);
        }
    }, [selectedCategoria]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    useEffect(() => {
        if (selectedCategoria) {
            fetchPratos();
        }
    }, [selectedCategoria, fetchPratos]);

    const handleSavePrato = async (prato: Partial<Prato>) => {
        try {
            const method = editingPrato?.id ? 'PATCH' : 'POST';
            const url = editingPrato?.id ? `/api/admin/pratos/${editingPrato.id}` : '/api/admin/pratos';

            await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(prato)
            });

            setShowModal(false);
            setEditingPrato(null);
            fetchPratos();
            fetchData();
        } catch (error) {
            console.error('Erro ao salvar prato:', error);
        }
    };

    const handleDeletePrato = async (pratoId: number) => {
        if (!confirm('Tem certeza que deseja eliminar este prato?')) return;

        try {
            await fetch(`/api/admin/pratos/${pratoId}`, { method: 'DELETE' });
            fetchPratos();
            fetchData();
        } catch (error) {
            console.error('Erro ao eliminar prato:', error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B2C]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pb-24">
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
                            <Link href="/admin/cardapio" className="px-4 py-2 bg-[#FF6B2C] rounded-lg text-sm font-medium">
                                Cardápio
                            </Link>
                            <Link href="/admin/estatisticas" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
                                Estatísticas
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Gestão do Cardápio</h2>
                    <button
                        onClick={() => { setEditingPrato(null); setShowModal(true); }}
                        className="px-4 py-2 bg-[#FF6B2C] hover:bg-[#FF5722] rounded-lg text-sm font-medium transition-colors"
                    >
                        + Novo Prato
                    </button>
                </div>

                {/* Pratos List */}
                <div className="grid gap-4">
                    {pratos.map((prato) => (
                        <div
                            key={prato.id}
                            className="bg-white/5 border border-white/10 rounded-2xl p-5 flex gap-4"
                        >
                            {/* Imagem */}
                            <div className="w-24 h-24 bg-white/10 rounded-xl overflow-hidden flex-shrink-0">
                                {prato.imagem ? (
                                    <Image
                                        src={prato.imagem}
                                        alt={prato.nome}
                                        width={96}
                                        height={96}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-white/30 text-3xl">
                                        🍽️
                                    </div>
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="font-bold text-lg">{prato.nome}</h3>
                                        <p className="text-white/50 text-sm mt-1 line-clamp-2">{prato.descricao}</p>
                                    </div>
                                    <span className="text-[#FF6B2C] font-bold text-lg">€{prato.preco.toFixed(2)}</span>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-3 mt-4">
                                    <div className="flex-1" />
                                    <button
                                        onClick={() => { setEditingPrato(prato); setShowModal(true); }}
                                        className="text-xs px-3 py-1.5 bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 rounded-lg transition-colors"
                                    >
                                        ✏️ Editar
                                    </button>
                                    <button
                                        onClick={() => handleDeletePrato(prato.id)}
                                        className="text-xs px-3 py-1.5 bg-red-500/20 text-red-400 hover:bg-red-500/30 rounded-lg transition-colors"
                                    >
                                        🗑️ Eliminar
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {pratos.length === 0 && (
                        <div className="text-center py-12 text-white/50">
                            <p>Nenhum prato nesta categoria</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Categorias Bottom Nav - Fixed no fundo para fácil acesso mobile */}
            <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/10 safe-area-bottom">
                <div className="max-w-7xl mx-auto px-4 py-3">
                    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                        {categorias.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategoria(cat.id)}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap transition-all text-sm ${
                                    selectedCategoria === cat.id
                                        ? 'bg-[#FF6B2C] text-white shadow-lg shadow-[#FF6B2C]/30'
                                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                                }`}
                            >
                                <span className="font-medium">{cat.nome}</span>
                                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                                    selectedCategoria === cat.id
                                        ? 'bg-white/20'
                                        : 'bg-white/10'
                                }`}>
                                    {cat.total_pratos}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Modal de Edição */}
            {showModal && (
                <PratoModal
                    prato={editingPrato}
                    categorias={categorias}
                    selectedCategoria={selectedCategoria}
                    onClose={() => { setShowModal(false); setEditingPrato(null); }}
                    onSave={handleSavePrato}
                />
            )}
        </div>
    );
}

function PratoModal({
    prato,
    categorias,
    selectedCategoria,
    onClose,
    onSave
}: {
    prato: Prato | null;
    categorias: Categoria[];
    selectedCategoria: number | null;
    onClose: () => void;
    onSave: (prato: Partial<Prato>) => void;
}) {
    const [form, setForm] = useState({
        nome: prato?.nome || '',
        descricao: prato?.descricao || '',
        preco: prato?.preco || 0,
        categoria_id: prato?.categoria_id || selectedCategoria || categorias[0]?.id || 0,
        imagem: prato?.imagem || ''
    });
    const [uploading, setUploading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(prato?.imagem || '');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Preview local
        const localUrl = URL.createObjectURL(file);
        setPreviewUrl(localUrl);

        // Upload
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();
            if (data.success) {
                setForm({ ...form, imagem: data.data.url });
                setPreviewUrl(data.data.url);
            } else {
                alert('Erro ao fazer upload da imagem');
            }
        } catch (error) {
            console.error('Erro no upload:', error);
            alert('Erro ao fazer upload da imagem');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(form);
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-[#1a1a1a] rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
                <h3 className="text-xl font-bold mb-6">
                    {prato ? 'Editar Prato' : 'Novo Prato'}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Upload de Imagem */}
                    <div>
                        <label className="block text-sm text-white/60 mb-2">Imagem do Prato</label>
                        <div 
                            onClick={() => fileInputRef.current?.click()}
                            className="relative w-full h-40 bg-white/5 border-2 border-dashed border-white/20 rounded-xl overflow-hidden cursor-pointer hover:border-[#FF6B2C]/50 transition-colors"
                        >
                            {previewUrl ? (
                                <Image
                                    src={previewUrl}
                                    alt="Preview"
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-white/40">
                                    <span className="text-4xl mb-2">📷</span>
                                    <span className="text-sm">Clique para adicionar imagem</span>
                                </div>
                            )}
                            {uploading && (
                                <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#FF6B2C]"></div>
                                </div>
                            )}
                        </div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-white/60 mb-1">Nome</label>
                        <input
                            type="text"
                            value={form.nome}
                            onChange={(e) => setForm({ ...form, nome: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#FF6B2C] focus:outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-white/60 mb-1">Descrição</label>
                        <textarea
                            value={form.descricao}
                            onChange={(e) => setForm({ ...form, descricao: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#FF6B2C] focus:outline-none resize-none h-24"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-white/60 mb-1">Preço (€)</label>
                            <input
                                type="number"
                                step="0.01"
                                value={form.preco}
                                onChange={(e) => setForm({ ...form, preco: parseFloat(e.target.value) || 0 })}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#FF6B2C] focus:outline-none"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-white/60 mb-1">Categoria</label>
                            <select
                                value={form.categoria_id}
                                onChange={(e) => setForm({ ...form, categoria_id: parseInt(e.target.value) })}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#FF6B2C] focus:outline-none"
                            >
                                {categorias.map((cat) => (
                                    <option key={cat.id} value={cat.id} className="bg-[#1a1a1a]">
                                        {cat.nome}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-medium transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={uploading}
                            className="flex-1 py-3 bg-[#FF6B2C] hover:bg-[#FF5722] disabled:bg-gray-500 rounded-xl font-medium transition-colors"
                        >
                            {uploading ? 'Aguarde...' : 'Guardar'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
