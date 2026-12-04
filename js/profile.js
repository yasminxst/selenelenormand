// =============================================================================
// CONFIGURAÇÕES PESSOAIS — SELENE LENORMAND
// Edite apenas este arquivo para atualizar seu WhatsApp, Instagram, Pix,
// horários de atendimento e texto de apresentação.
// =============================================================================

window.SELENE_PROFILE = {
  brandName: 'Selene Lenormand',
  tagline: 'Cartomancia & Baralho Cigano',
  heroHeadline: 'Clareza, acolhimento e direção através das cartas',
  heroDescription:
    'Leituras individuais com o Baralho Cigano (Lenormand) feitas com sensibilidade, ética e objetividade para iluminar seus caminhos no amor, nas finanças e na sua jornada pessoal.',

  // Seção 2 — Quem sou eu & Estudo em Baralho
  aboutTitle: 'Quem sou eu',
  aboutSubtitle: 'Sobre mim',
  aboutParagraphs: [
    'Olá! Eu sou a Selene, cartomante dedicada ao Baralho Cigano (Lenormand). Acredito que as cartas não determinam um destino imutável — elas revelam energias, padrões e possibilidades para que você faça escolhas mais conscientes e seguras.',
    'Cada consulta é conduzida em um espaço de escuta acolhedora, sigilo absoluto e respeito à sua história, traduzindo a linguagem simbólica das lâminas em orientações claras e práticas para o seu momento atual.',
  ],
  deckStudyTitle: 'Meu estudo no Baralho Lenormand',
  deckStudyText:
    'Minha prática nasce do estudo contínuo da escola clássica do Petit Lenormand — as 36 cartas tradicionais, suas combinações, casas e polaridades. Ao unir técnica estruturada, leitura intuitiva e constante aprofundamento nos métodos de tiragem, busco entregar respostas diretas, profundas e verdadeiramente úteis para o seu dia a dia.',

  // Horário de Atendimento (edite conforme sua agenda real)
  schedule: {
    days: 'Segunda a Sábado',
    hours: '09h00 às 20h00 (horário de Brasília)',
    deliveryNote:
      'Atendimento 100% online via WhatsApp, com foto da mesa de cartas e explicação detalhada por áudio ou texto.',
  },

  // Contato (substitua pelos seus dados reais)
  contact: {
    // Coloque DDI + DDD + número sem espaços ou traços. Ex: 5511999999999
    whatsappNumber: '5500999999999',
    whatsappDisplay: '(00) 99999-9999',
    instagramHandle: '@selenelenormand',
    instagramUrl: 'https://instagram.com/selenelenormand',
  },

  // Pagamento via Pix (substitua pela sua chave Pix real)
  pix: {
    keyType: 'Chave Pix (E-mail / CPF / Aleatória)',
    keyValue: 'sua-chave-pix@exemplo.com',
    holderName: 'Selene Lenormand',
    instructions:
      'O pagamento é realizado via Pix antes do início da tiragem. Após transferir, basta enviar o comprovante no WhatsApp junto com seu nome completo e data de nascimento.',
  },
};

window.buildWhatsAppUrl = function buildWhatsAppUrl(customMessage) {
  const defaultMsg =
    'Olá, Selene! Vim pelo seu portfólio e gostaria de agendar uma leitura no Baralho Lenormand.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return 'https://wa.me/' + window.SELENE_PROFILE.contact.whatsappNumber + '?text=' + text;
};
