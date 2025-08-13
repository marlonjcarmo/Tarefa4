// src/App.tsx

import React, { useState, useEffect } from 'react';
import * as types from './types'; // Reutilizando a interface
import './App.css';
import RecursoForm from './components/RecursoForm';

const recursosIniciais: types.Recurso[] = [
  { id: 1, titulo: 'Leis de Kirchhoff', descricao: 'Aprenda sobre a Lei das Correntes e a Lei das Tensões.', categoria: 'Teoria' },
  { id: 2, titulo: 'Resistores em Série e Paralelo', descricao: 'Exercícios práticos para identificar e calcular resistências equivalentes.', categoria: 'Prática' },
  { id: 3, titulo: 'Circuito com 3 Lâmpadas', descricao: 'Desafio interativo para resolver um circuito elétrico complexo.', categoria: 'Desafio' },
  { id: 4, titulo: 'Medindo Tensão e Corrente', descricao: 'Simulador de multímetro para prática de medições.', categoria: 'Prática' },
  { id: 5, titulo: 'Ohm na Prática', descricao: 'Fase interativa para aplicar a Lei de Ohm em um circuito simples.', categoria: 'Teoria' },
];

const App: React.FC = () => {
  const [recursos, setRecursos] = useState<types.Recurso[]>(recursosIniciais);
  const [termoBusca, setTermoBusca] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString('pt-BR', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    setCurrentDate(`Hoje é ${formattedDate}`);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.className = darkMode ? '' : 'bg-dark text-white';
  };

  const handleBusca = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTermoBusca(event.target.value);
  };

  const handleAddRecurso = (novoRecurso: Omit<types.Recurso, 'id'>) => {
    setRecursos(prevRecursos => [
      ...prevRecursos,
      { ...novoRecurso, id: Date.now() },
    ]);
    setMessage('Novo recurso adicionado com sucesso!');
  };

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 3000); // Esconde a mensagem após 3 segundos
      return () => clearTimeout(timer);
    }
  }, [message]);

  const recursosFiltrados = recursos.filter(recurso =>
    recurso.titulo.toLowerCase().includes(termoBusca.toLowerCase()) ||
    recurso.descricao.toLowerCase().includes(termoBusca.toLowerCase()) ||
    recurso.categoria.toLowerCase().includes(termoBusca.toLowerCase())
  );

  return (
    <div className="container py-4">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary rounded">
        <a className="navbar-brand" href="#">Game Circuitos</a>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#sobre">Sobre o Projeto</a></li>
            <li className="nav-item"><a className="nav-link" href="#funcionalidades">Funcionalidades</a></li>
            <li className="nav-item"><a className="nav-link" href="#catalogo">Catálogo</a></li>
            <li className="nav-item"><a className="nav-link" href="#contato">Contato</a></li>
          </ul>
        </div>
      </nav>

      {/* Data atual */}
      <div className="text-end mt-3">
        <small>{currentDate}</small>
      </div>

      {/* Mensagem de confirmação */}
      {message && (
        <div className="alert alert-success mt-3" role="alert">
          {message}
        </div>
      )}

      {/* Formulário de Adição de Recursos */}
      <RecursoForm onAddRecurso={handleAddRecurso} />

      {/* Apresentação */}
      <section id="sobre" className="mt-5 text-center">
        <h1>Game Sério para Ensino de Circuitos Elétricos</h1>
        <h3>Desenvolvido em Kotlin para dispositivos móveis</h3>
        <p className="mt-3">
          Este projeto visa transformar o ensino de circuitos elétricos com uma abordagem lúdica e interativa
          [cite_start]por meio de um game sério baseado em gamificação[cite: 358, 359].
        </p>
        <img src="/projeto.jpg" alt="Imagem do Projeto" className="img-fluid mt-3 rounded" />
      </section>

      {/* Cards */}
      <section id="funcionalidades" className="mt-5">
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Funcionalidades</h5>
                <p className="card-text">Fases interativas, desafios práticos de circuitos, feedback em tempo real e sistema de conquistas.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Tecnologias</h5>
                <p className="card-text">Kotlin, Android Studio, Design Instrucional, Firebase, Bootstrap e princípios de gamificação.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Diferenciais</h5>
                [cite_start]<p className="card-text">Aprendizagem prática, redução da evasão escolar, motivação dos alunos e ensino personalizado[cite: 373, 375].</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo */}
      <section id="catalogo" className="mt-5">
        <h2 className="text-center">Catálogo de Recursos Educacionais</h2>
        <div className="mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar recursos..."
            value={termoBusca}
            onChange={handleBusca}
          />
        </div>
        <div className="row">
          {recursosFiltrados.length > 0 ? (
            recursosFiltrados.map(recurso => (
              <div key={recurso.id} className="col-md-6 mb-4">
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title">{recurso.titulo}</h5>
                    <p className="card-text">{recurso.descricao}</p>
                    <span className="badge bg-info text-dark">{recurso.categoria}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p>Nenhum recurso encontrado com o termo de busca "{termoBusca}".</p>
            </div>
          )}
        </div>
      </section>

      {/* Botão de alternância de tema */}
      <div className="text-center my-4">
        <button className="btn btn-secondary" onClick={toggleTheme}>
          Alternar Tema Claro/Escuro
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white text-center py-3 w-100 mt-5 rounded" id="contato">
        <p>Marlon José do Carmo | Pós-Graduação Desenvolvimento Web e Mobile - 2025</p>
        <p>Email: marlon.ufjf@gmail.com | GitHub: github.com/marlonjcarmo</p>
      </footer>
    </div>
  );
};

export default App;