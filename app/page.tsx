"use client"
import React from 'react';
import { Hammer, Camera, FileText, ChevronRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Menu Superior */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
          <Hammer /> ConstructVision
        </h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition">
          Acessar Painel
        </button>
      </nav>

      {/* Hero Section - O que brilha no olho do cliente */}
      <header className="max-w-6xl mx-auto py-20 px-6 text-center">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
          Transforme Plantas em <span className="text-blue-600">Experiências Reais</span>
        </h2>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          Crie orçamentos profissionais e apresente tours virtuais 3D que fecham contratos de alto padrão em minutos.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-blue-600 text-white text-lg px-8 py-4 rounded-xl font-bold hover:scale-105 transition transform">
            Começar Agora Grátis
          </button>
          <button className="bg-white border-2 border-slate-200 text-lg px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition">
            Ver Demonstração
          </button>
        </div>
      </header>

      {/* Diferenciais */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="p-8 rounded-2xl bg-slate-50">
            <Camera className="text-blue-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-bold mb-2">Visualização 3D</h3>
            <p className="text-slate-600">Integre seus modelos do SketchUp ou Revit e encante seu cliente com realismo.</p>
          </div>
          <div className="p-8 rounded-2xl bg-slate-50">
            <FileText className="text-blue-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-bold mb-2">Orçamentos Rápidos</h3>
            <p className="text-slate-600">Gere PDFs profissionais com sua marca e envie direto para o WhatsApp do cliente.</p>
          </div>
          <div className="p-8 rounded-2xl bg-slate-50">
            <ChevronRight className="text-blue-600 w-12 h-12 mb-4" />
            <h3 className="text-xl font-bold mb-2">Gestão de Obra</h3>
            <p className="text-slate-600">Acompanhe o progresso e custos em um só lugar, de forma simples e visual.</p>
          </div>
        </div>
      </section>

      {/* Rodapé Simples */}
      <footer className="py-10 text-center text-slate-400 border-t">
        <p>© 2026 ConstructVision - Tecnologia para Construção Civil</p>
      </footer>
    </div>
  );
}