import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <span className="text-2xl font-light tracking-tighter text-slate-900">
            DENTAL<span className="font-bold text-blue-600">CLINIC</span>
          </span>
        </div>
        
        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-10">
          <a href="#servicos" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">ESPECIALIDADES</a>
          <a href="#agendamento" className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-600 transition duration-300">
            AGENDAR CONSULTA
          </a>
        </nav>

        {/* Botão Menu Mobile (Hambúrguer) */}
        <button 
          className="md:hidden text-slate-900 p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Dropdown do Menu Mobile */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-6 py-4 flex flex-col gap-4 shadow-lg absolute w-full left-0">
          <a 
            href="#servicos" 
            onClick={() => setIsMenuOpen(false)}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 py-2"
          >
            ESPECIALIDADES
          </a>
          <a 
            href="#agendamento" 
            onClick={() => setIsMenuOpen(false)}
            className="bg-blue-600 text-white text-center px-6 py-3 rounded-xl text-sm font-bold shadow-md"
          >
            AGENDAR CONSULTA
          </a>
        </div>
      )}
    </header>
  );
}