const services = [
  {
    title: "Implantes Dentários",
    desc: "Reabilitação oral com tecnologia guiada para máxima precisão.",
    img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1974&auto=format&fit=crop"
  },
  {
    title: "Lentes de Contato",
    desc: "Transformação estética do sorriso com lâminas ultra-finas de porcelana.",
    img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop"
  },
  {
    title: "Invisalign",
    desc: "Alinhamento dentário com aparelhos invisíveis e confortáveis.",
    img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Nossas Especialidades</h2>
          <div className="w-16 h-1 bg-blue-600 mt-4"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="overflow-hidden rounded-2xl mb-6 shadow-lg">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}