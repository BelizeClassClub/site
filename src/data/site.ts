// Visitor-facing content (PT-BR). Lazer list and one-liners still need the condo's confirmation.
import {
  BookOpen,
  Cake,
  ChefHat,
  Clapperboard,
  Dice5,
  Dumbbell,
  Flower2,
  PartyPopper,
  Puzzle,
  TreeDeciduous,
  Trophy,
  WavesLadder,
} from '@lucide/astro';

export const site = {
  name: 'Belize Class Club',
  url: 'https://www.belizeclassclub.com.br',
  title: 'Belize Class Club · Condomínio no Bairro dos Estados, João Pessoa',
  description: 'Condomínio residencial no Bairro dos Estados, em João Pessoa - PB. Lazer, regras de convivência e contato com a administração.',
  street: 'Av. Espírito Santo, 940',
  neighborhood: 'Bairro dos Estados',
  city: 'João Pessoa - PB',
  cep: '58030-110',
  email: 'condominiobelizejp@gmail.com',
};

// Directions open in the visitor's own maps app; no map embed, so no third-party scripts on the page.
const fullAddress = `${site.street}, ${site.neighborhood}, ${site.city}, ${site.cep}`;
export const directions = {
  google: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  waze: `https://waze.com/ul?q=${encodeURIComponent(fullAddress)}&navigate=yes`,
};

export const stats = [
  { value: 30, label: 'andares' },
  { value: 3, label: 'aptos por andar' },
  { value: 90, label: 'unidades' },
];

export const amenities = [
  { name: 'Piscina', line: 'Para refrescar os dias de sol.', icon: WavesLadder },
  { name: 'Espaço gourmet', line: 'Para receber amigos e família.', icon: ChefHat },
  { name: 'Fitness', line: 'Treino sem sair de casa.', icon: Dumbbell },
  { name: 'Salão de festas', line: 'Aniversários e confraternizações.', icon: PartyPopper },
  { name: 'Salão infantil e teen', line: 'Festas para crianças e adolescentes.', icon: Cake },
  { name: 'Brinquedoteca', line: 'Brincadeira para os pequenos.', icon: Puzzle },
  { name: 'Home cinema', line: 'Sessão de filme com a família.', icon: Clapperboard },
  { name: 'Sala de estudos', line: 'Silêncio para estudar e trabalhar.', icon: BookOpen },
  { name: 'Espaço mulher', line: 'Cuidado e bem-estar.', icon: Flower2 },
  { name: 'Salão de jogos', line: 'Diversão para todas as idades.', icon: Dice5 },
  { name: 'Quadra', line: 'Esporte ao ar livre.', icon: Trophy },
  { name: 'Playground', line: 'Diversão ao ar livre para as crianças.', icon: TreeDeciduous },
];

// Placeholders until the condo sends the official text.
export const rules = [
  { title: 'Mudanças', text: 'Agende com a administração com antecedência. Horários e procedimentos em breve.' },
  { title: 'Obras e reformas', text: 'Comunique a administração antes de começar. Horários permitidos e documentos exigidos em breve.' },
  { title: 'Entregas e visitantes', text: 'Orientações sobre encomendas e acesso de visitantes em breve.' },
  { title: 'Prestadores de serviço', text: 'Orientações sobre cadastro e acesso de prestadores em breve.' },
];
