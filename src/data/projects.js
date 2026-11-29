
import db from '../assets/project_cards_img/db.jpg'
import cardapioDigital from '../assets/project_cards_img/cardapio_digital_p.jpg'
import loja from '../assets/project_cards_img/loja.jpg'
import tetris from '../assets/project_cards_img/tetris.jpg'
import backend from '../assets/project_cards_img/backend.jpg'
import controleDeEstoque from '../assets/project_cards_img/controle_de_estoque.jpg'

export const projects = [
  {
    slug: 'loja-virtual',
    title: 'Loja virtual',
    description: 'E-commerce para apresentação e comercialização de produtos.',
    image: loja,
    alt: 'Interface visual do projeto de loja virtual',
  },
  {
    slug: 'tetronomio',
    title: 'Tetronomio Classic',
    description: 'Projeto autoral de aplicativo para Android e iOS.',
    image: tetris,
    alt: 'Interface do jogo Tetronomio Classic',
  },
  {
    slug: 'sistema-biblioteca',
    title: 'Sistema de biblioteca',
    description: 'Controle de itens, usuários, empréstimos, devoluções, prazos e multas.',
    image: db,
    alt: 'Imagem do sistema de biblioteca',
  },
  {
    slug: 'sistema-backend',
    title: 'Sistema de autenticação e gestão de mídia',
    description: 'Plataforma backend para gerenciamento de usuários e arquivos.',
    image: backend,
    alt: 'Imagem do projeto backend',
  },
  {
    slug: 'cardapio-digital',
    title: 'Cardápio digital',
    description: 'Sistema online para restaurantes, com apresentação de produtos e pedidos.',
    image: cardapioDigital,
    alt: 'Interface do cardápio digital',
  },
  {
    slug: 'controle-estoque',
    title: 'Sistema de gestão',
    description: 'Controle de estoque, clientes e relatórios.',
    image: controleDeEstoque,
    alt: 'Interface do sistema de controle de estoque',
  },
]
