import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import SchedulingForm from '../components/SchedulingForm'; // Componente do formulário anterior
import Footer from '../components/Footer';
import { useScheduling } from '../models/useScheduling';

export default function Home() {
  const { formData, handleChange, handleSubmit } = useScheduling('5511999999999');

  return (
    <div className="antialiased selection:bg-blue-100">
      <Header />
      <Hero />
      <Services />
      <div className="bg-slate-50 py-20">
        <SchedulingForm formData={formData} onChange={handleChange} onSubmit={handleSubmit} />
      </div>
      <Footer />
    </div>
  );
}