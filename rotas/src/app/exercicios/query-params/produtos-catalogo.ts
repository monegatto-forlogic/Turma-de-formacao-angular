export interface ProdutoCatalogo {
  nome: string;
  categoria: string;
}

export interface Categoria {
  valor: string; // o que vai na URL: ?categoria=eletronicos
  rotulo: string; // o que aparece no botão
}

export const CATEGORIAS: Categoria[] = [
  { valor: 'eletronicos', rotulo: 'Eletrônicos' },
  { valor: 'livros', rotulo: 'Livros' },
  { valor: 'casa', rotulo: 'Casa' },
];

export const PRODUTOS_CATALOGO: ProdutoCatalogo[] = [
  { nome: 'Fone de ouvido', categoria: 'eletronicos' },
  { nome: 'Carregador USB-C', categoria: 'eletronicos' },
  { nome: 'Dom Casmurro', categoria: 'livros' },
  { nome: 'O Cortiço', categoria: 'livros' },
  { nome: 'Luminária de mesa', categoria: 'casa' },
  { nome: 'Jogo de panelas', categoria: 'casa' },
];
