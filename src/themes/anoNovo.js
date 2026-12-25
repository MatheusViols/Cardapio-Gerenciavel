// src/themes/anoNovo.js
// Para usar a imagem: coloque o arquivo em src/assets/temas/ e descomente
import imagem from '../assets/temas/ano-novo.webp'

export default {
  id: 'ano-novo',
  periodo: { inicio: '12-20', fim: '01-02' }, // MM-DD, repete todo ano
  cores: {}, // ex.: { '--cor-destaque': '#8a6534' }
  hero: {
    chamada: 'Edição especial de Ano Novo',
    titulo: 'Feliz Ano Novo!',
    subtitulo: 'Comece o ano com muito doce. Encomendas abertas para a virada.',
    imagem: imagem, // troque por: imagem
    botao: 'Explorar cardápio',
  },
  secao: { chamada: 'Especial de Ano Novo', titulo: 'Nosso cardápio' },
  rodape: 'Feito com amor para adoçar seu Ano Novo',
  countdown: { rotulo: 'Faltam para o Ano Novo:', alvo: '01-01' },
  decoracoes: [],
}
