"use client"
import React, { useState } from 'react';
import { Hammer, Camera, FileText, Send } from 'lucide-react';
import { supabase } from './lib/supabase'; // Importando a ponte que criamos

export default function App() {
  const [nome, setNome] = useState('');
  const [projeto, setProjeto] = useState('');
  const [valor, setValor] = useState('');

  async function salvarOrcamento(e: any) {
    e.preventDefault();
    const { data, error } = await supabase
      .from('orçamentos') // Nome da tabela que criamos no Supabase
      .insert([{ cliente_nome: nome, projeto_nome: projeto, valor_estimado: valor }]);

    if (error) {
      alert('Erro ao salvar: ' + error.message);
    } else {
      alert('✅ Orçamento salvo com sucesso, Valdeci!');
      setNome(''); setProjeto(''); setValor('');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <nav className="flex justify-between items-center p-6 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2"><Hammer /> ConstructVision</h1>
      </nav>

      <div className="max-w-4xl mx-auto py-12 px-6">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-slate-800">
            <FileText className="text-blue-600" /> Novo Orçamento Inteligente
          </h2>
          
          <form onSubmit={salvarOrcamento} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Nome do Cliente</label>
              <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Ex: João da Silva" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Nome do Projeto</label>
              <input type="text" value={projeto} onChange={(e) => setProjeto(e.target.value)} className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Ex: Reforma Cozinha Luxo" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Valor Estimado (R$)</label>
              <input type="number" value={valor} onChange={(e) => setValor(e.target.value)} className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Ex: 50000" required />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold text-lg flex justify-center items-center gap-2 hover:bg-blue-700 transition transform active:scale-95">
              <Send size={20} /> Salvar e Gerar Proposta
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}