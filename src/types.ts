// src/types.ts

export interface Recurso {
  id: number;
  titulo: string;
  descricao: string;
  categoria: 'Teoria' | 'Prática' | 'Desafio';
}