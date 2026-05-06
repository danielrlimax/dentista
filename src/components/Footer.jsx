export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8 md:pt-20 md:pb-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Grid: Centralizado por padrão (mobile) e alinhado à esquerda no desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-center md:text-left">
          
          {/* Coluna 1: Logo e Descrição */}
          <div className="lg:col-span-2 flex flex-col items-center md:items-start">
            <span className="text-2xl font-light tracking-tighter text-slate-900 mb-6 block">
              DENTAL<span className="font-bold text-blue-600">CLINIC</span>
            </span>
            <p className="text-slate-500 max-w-sm mb-6 leading-relaxed">
              Acreditamos que um sorriso saudável transforma vidas. Nossa missão é oferecer odontologia de excelência com o máximo de conforto e tecnologia.
            </p>
            <div className="text-xs text-slate-400 uppercase tracking-widest leading-relaxed">
              Dra. Marina Santos | CRO-SP 00.000 <br />
              Responsável Técnica
            </div>
          </div>
          
          {/* Coluna 2: Endereço */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-xs font-bold text-slate-900 mb-4 uppercase tracking-widest">Onde Estamos</h4>
            <p className="text-slate-500 text-sm leading-loose">
              Centro Médico Empresarial<br />
              Av. Paulista, 1500 - Sala 402<br />
              São Paulo - SP
            </p>
          </div>
          
          {/* Coluna 3: Contato */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-xs font-bold text-slate-900 mb-4 uppercase tracking-widest">Atendimento</h4>
            <p className="text-slate-500 text-sm leading-loose">
              Seg a Sex: 08h - 19h<br />
              Sábados: 09h - 13h<br />
              <a href="tel:11999998888" className="text-blue-600 font-bold hover:text-blue-700 transition duration-300">
                (11) 99999-8888
              </a>
            </p>
          </div>
        </div>
        
        {/* Linha Final: Copyright e Redes Sociais */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-400 text-sm text-center md:text-left">
            &copy; {currentYear} DentalClinic. Todos os direitos reservados.
          </p>
          
          {/* Ícones de Redes Sociais */}
          <div className="flex gap-5">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 hover:bg-pink-600 hover:text-white transition-all duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}