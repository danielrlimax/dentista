export default function SchedulingForm({ formData, onChange, onSubmit }) {
  // Estilo padronizado para os inputs, mantendo a estética limpa
  const inputClass = "w-full border-b-2 border-slate-200 bg-transparent px-2 py-3 focus:border-blue-600 focus:outline-none transition-colors text-slate-800 placeholder:text-slate-400";

  return (
    <div className="max-w-4xl mx-auto px-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-14">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Agende sua Avaliação</h2>
          <p className="text-slate-500 mt-3">Preencha os dados e fale com nossa equipe diretamente pelo WhatsApp.</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-8">
          {/* Grid responsivo: 1 coluna no celular, 2 no PC */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Nome Completo</label>
              <input type="text" name="nome" required value={formData.nome} onChange={onChange} className={inputClass} placeholder="Seu nome" />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">WhatsApp</label>
              <input type="tel" name="telefone" required value={formData.telefone} onChange={onChange} className={inputClass} placeholder="(11) 90000-0000" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Tratamento</label>
              <select name="servico" value={formData.servico} onChange={onChange} className={inputClass}>
                <option value="Avaliação Geral">Avaliação Geral</option>
                <option value="Implantes">Implantes Dentários</option>
                <option value="Lentes de Contato">Lentes de Contato</option>
                <option value="Invisalign / Aparelho">Ortodontia (Aparelhos)</option>
                <option value="Clareamento">Clareamento</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Data Preferencial</label>
              <input type="date" name="dataDesejada" required value={formData.dataDesejada} onChange={onChange} className={inputClass} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Mensagem Opcional</label>
            <textarea name="mensagem" rows="2" value={formData.mensagem} onChange={onChange} className={inputClass} placeholder="Alguma dúvida ou sintoma específico?"></textarea>
          </div>

          <div className="pt-4">
            <button type="submit" className="w-full bg-slate-900 text-white font-bold text-lg py-5 rounded-2xl hover:bg-blue-600 transition-colors duration-300 shadow-xl flex justify-center items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
              </svg>
              Finalizar Agendamento
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}