// src/components/RecursoForm.tsx

import React, { useState, FormEvent } from 'react';
import { Recurso } from '../types';

interface RecursoFormProps {
  onAddRecurso: (recurso: Omit<Recurso, 'id'>) => void;
}

const RecursoForm: React.FC<RecursoFormProps> = ({ onAddRecurso }) => {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState<'Teoria' | 'Prática' | 'Desafio'>('Teoria');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onAddRecurso({
      titulo,
      descricao,
      categoria,
    });
    // Limpar o formulário após a submissão
    setTitulo('');
    setDescricao('');
    setCategoria('Teoria');
  };

  return (
    <div className="card my-4">
      <div className="card-header">
        <h5>Adicionar Novo Recurso</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="titulo" className="form-label">Título</label>
            <input
              type="text"
              className="form-control"
              id="titulo"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="descricao" className="form-label">Descrição</label>
            <textarea
              className="form-control"
              id="descricao"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="categoria" className="form-label">Categoria</label>
            <select
              className="form-control"
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value as 'Teoria' | 'Prática' | 'Desafio')}
            >
              <option value="Teoria">Teoria</option>
              <option value="Prática">Prática</option>
              <option value="Desafio">Desafio</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary">Adicionar Recurso</button>
        </form>
      </div>
    </div>
  );
};

export default RecursoForm;