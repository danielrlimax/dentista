import { useState } from 'react';

export function useScheduling(clinicPhone) {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    servico: 'Avaliação Geral',
    dataDesejada: '',
    mensagem: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const texto = `Olá! Gostaria de agendar uma consulta:
*Nome:* ${formData.nome}
*Telefone:* ${formData.telefone}
*Serviço:* ${formData.servico}
*Data:* ${formData.dataDesejada}
*Obs:* ${formData.mensagem || 'Sem observações'}`;

    window.open(`https://wa.me/${clinicPhone}?text=${encodeURIComponent(texto)}`, '_blank');
  };

  return { formData, handleChange, handleSubmit };
}