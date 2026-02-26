export type Task = {
    id: string;
    title: string;
    completed: boolean;
    category: 'Trabalho' | 'Pessoal' | 'Estudos'; // Adicionado para o Desafio 7.5
};