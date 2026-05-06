export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Imagem de Fundo 100% largura/altura */}
      <img 
        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop" 
        className="absolute inset-0 w-full h-full object-cover"
        alt="Consultório Odontológico Moderno"
      />
      {/* Overlay escuro para garantir que o texto branco seja legível */}
      <div className="absolute inset-0 bg-slate-900/40"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Excelência em cada <br/> 
            {/* Efeito de Borda Azul e Interior Branco */}
            <span className="text-white">
              detalhe do seu sorriso.
            </span>
          </h1>
          <p className="text-xl md:text-2xl font-light mb-10 opacity-90">
            Tecnologia avançada e atendimento humanizado para transformar sua saúde bucal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#agendamento" className="bg-blue-600 text-center px-10 py-5 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-2xl">
              Agendar Avaliação via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}