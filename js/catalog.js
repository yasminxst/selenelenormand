// =============================================================================
// CATÁLOGO COMPLETO — SELENE LENORMAND
// Todos os valores abaixo correspondem exatamente às tabelas oficiais.
// Você pode editar descrições e perguntas de qualquer método livremente.
// =============================================================================

window.SELENE_CATALOG = {
  singleQuestions: {
    cardsExplanation:
      'Cada pergunta avulsa é respondida com 6 cartas do Baralho Lenormand para uma leitura completa da situação, acompanhadas de + 1 carta de conselho para orientar seu próximo passo.',
    cardsBadge: '6 cartas + 1 conselho por pergunta',
    items: [
      { id: '1-pergunta', label: '1 pergunta', price: 'R$ 15,00', count: 1 },
      { id: '2-perguntas', label: '2 perguntas', price: 'R$ 28,00', count: 2 },
      { id: '3-perguntas', label: '3 perguntas', price: 'R$ 40,00', count: 3 },
      { id: '4-perguntas', label: '4 perguntas', price: 'R$ 50,00', count: 4 },
      { id: '5-perguntas', label: '5 perguntas', price: 'R$ 70,00', count: 5 },
    ],
  },

  loveMethods: [
    {
      id: 'templo-de-afrodite',
      name: 'Templo de Afrodite',
      price: 'R$ 32,00',
      idealFor: 'Casais, ficantes ou conexões em que você quer enxergar os dois lados.',
      summary:
        'Uma das tiragens amorosas mais clássicas e completas. Ela espelha os pensamentos, sentimentos e desejos de ambas as pessoas na conexão, revelando a tendência real do vínculo.',
      questions: [
        'O que você pensa e o que a outra pessoa pensa sobre a relação?',
        'O que existe no campo dos sentimentos de cada um?',
        'Qual é o nível de atração, desejo e sintonia física/energética?',
        'Qual a tendência futura para essa conexão nos próximos tempos?',
      ],
    },
    {
      id: 'depois-do-fim',
      name: 'Depois do fim',
      price: 'R$ 38,00',
      idealFor: 'Quem passou por um término ou afastamento e precisa de clareza.',
      summary:
        'Leitura cuidadosa voltada ao pós-término, avaliando o que ficou em aberto, como a outra pessoa está lidando com a ausência e se existe abertura real para reconciliação ou encerramento definitivo.',
      questions: [
        'Como a pessoa está se sentindo após o afastamento?',
        'O que ainda prende ou movimenta essa conexão energeticamente?',
        'Existe arrependimento ou intenção real de procurar você?',
        'Vale a pena aguardar uma volta ou encerrar esse ciclo de vez?',
        'Conselho das cartas para sua cura emocional neste momento.',
      ],
    },
    {
      id: 'ele-sobre-mim',
      name: 'Ele sobre mim',
      price: 'R$ 32,00',
      idealFor: 'Quando você quer entender com precisão como a pessoa te enxerga hoje.',
      summary:
        'Tiragem direcionada exclusivamente para a mente, o coração e as intenções da outra pessoa em relação a você, trazendo transparência sobre atitudes e sentimentos guardados.',
      questions: [
        'Como essa pessoa te enxerga atualmente?',
        'O que ela sente por você, mesmo que não demonstre?',
        'Quais são as verdadeiras intenções dela contigo?',
        'Qual será a próxima atitude dela em relação a você?',
      ],
    },
    {
      id: 'templo-do-diabo',
      name: 'Templo do diabo',
      price: 'R$ 38,00',
      idealFor: 'Relações intensas, paixões magnéticas ou conexões cheias de tensão.',
      summary:
        'Explora o lado profundo, magnético e instintivo do vínculo: desejos ocultos, tentações, ciúmes, apegos e dinâmicas de poder que influenciam a química entre vocês.',
      questions: [
        'Qual é o maior desejo ou fantasia que essa pessoa nutre por você?',
        'O que alimenta a atração magnética e a intensidade entre vocês?',
        'Existem ciúmes, possessividade ou jogos de poder escondidos?',
        'Quais armadilhas emocionais precisam de atenção nesse vínculo?',
        'Para onde essa paixão está conduzindo vocês dois?',
      ],
    },
    {
      id: 'ficar-ou-desistir',
      name: 'Ficar ou Desistir',
      price: 'R$ 23,00',
      idealFor: 'Momentos de dúvida em que você precisa tomar uma decisão afetiva.',
      summary:
        'Método objetivo para destravar a indecisão, comparando de forma clara os caminhos possíveis caso você invista na relação ou decida seguir em frente.',
      questions: [
        'Qual é a realidade atual da relação sem ilusões?',
        'O que tende a acontecer se você escolher ficar e insistir?',
        'O que se abre na sua vida se você escolher desistir e seguir?',
        'Qual é o conselho principal do baralho para sua escolha?',
      ],
    },
    {
      id: 'a-taca-do-amor',
      name: 'A Taça do Amor',
      price: 'R$ 48,00',
      idealFor: 'Quem busca um panorama profundo da vida amorosa e da reciprocidade.',
      summary:
        'Tiragem aprofundada que investiga o transbordamento emocional do vínculo: o que nutre a relação, o que a desgasta, a reciprocidade verdadeira e o potencial de solidez afetiva.',
      questions: [
        'O que verdadeiramente une vocês e sustenta o sentimento?',
        'O que está esvaziando ou bloqueando a harmonia da relação?',
        'Há reciprocidade emocional e disposição para construir algo sólido?',
        'Quais mudanças são necessárias para o relacionamento florescer?',
        'Qual é o desfecho e a perspectiva a médio prazo para o casal?',
      ],
    },
    {
      id: 'mandala-amorosa',
      name: 'Mandala Amorosa',
      price: 'R$ 48,00',
      idealFor: 'Visão 360° completa de toda a dinâmica afetiva e dos próximos ciclos.',
      summary:
        'Uma leitura ampla em formato de mandala que percorre passado recente, presente, influências externas, expectativas, desafios e tendências futuras da sua vida amorosa.',
      questions: [
        'Qual energia rege o seu campo amoroso hoje?',
        'O que do passado ainda reflete no presente da conexão?',
        'Existem influências externas ou interferências no caminho de vocês?',
        'Quais são os pontos fortes e os desafios reais do vínculo?',
        'O que esperar dos próximos ciclos afetivos e qual o conselho central?',
      ],
    },
    {
      id: 'primeiro-encontro',
      name: 'Primeiro Encontro',
      price: 'R$ 23,00',
      idealFor: 'Antes ou logo após conhecer alguém novo e querer sentir a vibe.',
      summary:
        'Leitura leve e certeira para avaliar a primeira impressão, a compatibilidade imediata e o potencial de continuidade após os primeiros contatos ou encontros.',
      questions: [
        'Qual energia envolve esse encontro ou início de aproximação?',
        'Que impressão você causa (ou causará) nessa pessoa?',
        'Há química e afinidade para evoluir além do primeiro contato?',
        'Dica das cartas para o encontro fluir da melhor maneira.',
      ],
    },
    {
      id: 'triangulo-amoroso',
      name: 'Triângulo amoroso',
      price: 'R$ 28,00',
      idealFor: 'Situações que envolvem uma terceira pessoa ou disputa afetiva.',
      summary:
        'Traz clareza direta e sem julgamentos sobre como a outra pessoa se divide entre os dois vínculos, o que sente por cada lado e qual tendência se fortalece.',
      questions: [
        'O que a pessoa realmente sente por você dentro dessa dinâmica?',
        'Como está de verdade a ligação dela com a outra pessoa?',
        'Ela tem intenção real de fazer uma escolha definitiva?',
        'Qual é o desfecho mais provável para esse triângulo?',
      ],
    },
    {
      id: 'para-solteiros',
      name: 'Para solteiros',
      price: 'R$ 28,00',
      idealFor: 'Quem está solteiro(a) e quer saber como destravar e atrair o amor.',
      summary:
        'Voltada para quem deseja abrir caminhos afetivos, identificando o que atrai ou bloqueia novos pretendentes e quais oportunidades estão se aproximando.',
      questions: [
        'Como está a sua energia de atração para o amor hoje?',
        'Existe algum bloqueio emocional ou padrão repetitivo a liberar?',
        'Há alguém novo (ou já conhecido) se aproximando em breve?',
        'O que você pode fazer para favorecer um novo relacionamento saudável?',
      ],
    },
    {
      id: 'meu-proximo-amor',
      name: 'Meu próximo amor',
      price: 'R$ 38,00',
      idealFor: 'Quem quer conhecer as características e a energia do próximo relacionamento.',
      summary:
        'Uma leitura encantadora focada no próximo grande vínculo amoroso que entra no seu caminho — perfil emocional, como vocês podem se conectar e o que essa relação traz.',
      questions: [
        'Quais são as principais características e energia do seu próximo amor?',
        'Como e em qual contexto essa aproximação tende a acontecer?',
        'Qual será a dinâmica e o propósito desse novo relacionamento?',
        'O que fazer desde já para alinhar seu caminho a essa chegada?',
      ],
    },
  ],

  financialMethods: [
    {
      id: 'fonte-da-riqueza',
      name: 'Fonte da riqueza',
      price: 'R$ 39,00',
      idealFor: 'Descobrir onde está o seu maior potencial de prosperidade e ganhos.',
      summary:
        'Mapeia seus talentos lucrativos, fontes de entrada financeira e bloqueios sutis que impedem o dinheiro de circular com mais fluidez na sua vida.',
      questions: [
        'Como está o fluxo energético da sua prosperidade neste momento?',
        'Onde está a sua principal fonte de ganhos e oportunidades agora?',
        'O que está drenando ou travando o crescimento do seu dinheiro?',
        'Qual atitude prática ativa sua abundância nas próximas semanas?',
      ],
    },
    {
      id: 'rota-do-sucesso',
      name: 'Rota do Sucesso',
      price: 'R$ 72,00',
      idealFor: 'Planejamento estratégico completo de carreira, negócios e metas altas.',
      summary:
        'O método financeiro e profissional mais completo do catálogo. Traça um mapa passo a passo do seu cenário atual até a consolidação das suas metas profissionais e materiais.',
      questions: [
        'Qual é o retrato real da sua fase profissional e financeira hoje?',
        'Quais oportunidades de crescimento, promoção ou expansão estão no horizonte?',
        'Quais riscos, concorrências ou decisões impulsivas você deve evitar?',
        'Quais parcerias, habilidades ou investimentos trarão maior retorno?',
        'Qual estratégia e direcionamento consolidam seu sucesso a médio prazo?',
      ],
    },
    {
      id: 'movimento-financeiro',
      name: 'Movimento Financeiro',
      price: 'R$ 42,00',
      idealFor: 'Entender entradas, saídas e movimentações de dinheiro no curto prazo.',
      summary:
        'Focado no ritmo do dinheiro entrando e saindo: avalia pagamentos, vendas, negociações, dívidas e onde concentrar sua energia para gerar giro financeiro mais rápido.',
      questions: [
        'Quais movimentações e entradas financeiras se aproximam?',
        'Onde há risco de gastos imprevistos ou desequilíbrio?',
        'Como acelerar vendas, ganhos extras ou acordos pendentes?',
        'Qual postura traz mais segurança e fôlego ao seu caixa?',
      ],
    },
    {
      id: 'ferradura-financeira',
      name: 'Ferradura Financeira',
      price: 'R$ 58,00',
      idealFor: 'Leitura clássica de 7 posições para destravar finanças e trabalho.',
      summary:
        'Inspirada na tradicional tiragem em arco da ferradura, analisa passado financeiro, cenário presente, influências ocultas, obstáculos, ambiente de trabalho e o resultado final.',
      questions: [
        'Quais escolhas passadas influenciam suas finanças atualmente?',
        'Qual é o ponto central do seu momento financeiro hoje?',
        'Que fatores ocultos ou oportunidades inesperadas estão surgindo?',
        'Qual é o maior obstáculo a superar na vida material?',
        'Qual é a tendência de fechamento e o conselho de prosperidade?',
      ],
    },
  ],

  personalMethods: [
    {
      id: 'quem-e-voce',
      name: 'Quem é você',
      price: 'R$ 32,00',
      idealFor: 'Autoconhecimento profundo sobre essência, luzes e sombras.',
      summary:
        'Um espelho energético da sua personalidade no momento atual, revelando forças naturais, dons adormecidos e padrões internos que merecem acolhimento.',
      questions: [
        'Qual é a sua maior força interior e brilho pessoal hoje?',
        'Quais traços ou crenças têm te limitado sem você perceber?',
        'Como o mundo externo te enxerga neste ciclo?',
        'Qual potencial seu pede espaço para florescer agora?',
      ],
    },
    {
      id: 'analise-geral',
      name: 'Análise Geral',
      price: 'R$ 38,00',
      idealFor: 'Panorama equilibrado de todas as principais áreas da sua vida.',
      summary:
        'Leitura abrangente que observa amor, trabalho/finanças, emocional e espiritualidade em conjunto, mostrando onde sua energia está concentrada e o que pede atenção.',
      questions: [
        'Como está sua energia geral neste momento?',
        'Quais são os destaques na vida afetiva e nas relações?',
        'O que se movimenta no campo profissional e financeiro?',
        'Qual mensagem de equilíbrio e proteção o baralho traz para você?',
      ],
    },
    {
      id: 'amor-proprio',
      name: 'Amor Próprio',
      price: 'R$ 32,00',
      idealFor: 'Fortalecer autoestima, limites saudáveis e autocuidado emocional.',
      summary:
        'Tiragem acolhedora dedicada a reconectar você ao seu próprio valor, curar autocríticas e construir uma relação mais gentil e confiante consigo mesma.',
      questions: [
        'Como está o seu nível de autoestima e acolhimento interno hoje?',
        'Onde você tem se colocado em segundo plano ou drenado sua energia?',
        'Qual qualidade sua merece ser celebrada e valorizada agora?',
        'Que prática de amor próprio vai transformar sua rotina neste ciclo?',
      ],
    },
    {
      id: 'renascendo-em-mim',
      name: 'Renascendo em mim',
      price: 'R$ 43,00',
      idealFor: 'Fases de recomeço, superação emocional e reconstrução pessoal.',
      summary:
        'Criada para momentos de virada interna: ajuda a encerrar versões antigas, resgatar sua potência e desenhar um novo ciclo com leveza e autenticidade.',
      questions: [
        'O que precisa ser deixado para trás para o seu renascimento?',
        'Qual aprendizado profundo você carrega das fases recentes?',
        'Que nova versão de você está nascendo agora?',
        'Quais passos práticos fortalecem esse recomeço?',
      ],
    },
    {
      id: 'energia-semanal',
      name: 'Energia Semanal',
      price: 'R$ 21,00',
      idealFor: 'Acompanhar o clima energético e se preparar para os próximos 7 dias.',
      summary:
        'Leitura ágil e certeira com a previsão energética da sua semana, destacando oportunidades, pontos de atenção e a melhor postura para aproveitar os dias.',
      questions: [
        'Qual é a energia regente da sua semana?',
        'Onde surgem as melhores oportunidades nos próximos dias?',
        'Qual alerta ou situação pede mais calma e cautela?',
        'Qual conselho guia suas decisões ao longo da semana?',
      ],
    },
    {
      id: 'qual-caminho-seguir',
      name: 'Qual caminho seguir',
      price: 'R$ 28,00',
      idealFor: 'Encruzilhadas pessoais, mudanças ou escolhas entre duas opções.',
      summary:
        'Compara com clareza os caminhos à sua frente, mostrando o cenário, os ganhos e os desafios de cada escolha para que você decida com segurança.',
      questions: [
        'O que está em jogo na decisão que você precisa tomar?',
        'O que tende a se desenrolar pelo Caminho A?',
        'O que tende a se desenrolar pelo Caminho B?',
        'Qual direção está mais alinhada ao seu bem-estar e propósito?',
      ],
    },
    {
      id: 'energia-mensal',
      name: 'Energia Mensal',
      price: 'R$ 40,00',
      idealFor: 'Visão clara das tendências, desafios e conquistas do mês inteiro.',
      summary:
        'Mapeia as vibrações que acompanham o seu mês semana a semana ou por áreas-chave, permitindo planejar seus passos com muito mais consciência.',
      questions: [
        'Qual é o tema central e a energia principal do seu mês?',
        'Quais portas se abrem no amor, na rotina e nas finanças?',
        'Que desafios emocionais ou práticos merecem atenção?',
        'Como encerrar este mês em alta vibração e equilíbrio?',
      ],
    },
    {
      id: 'jogo-do-glamour',
      name: 'Jogo do glamour',
      price: 'R$ 52,00',
      idealFor: 'Elevar magnetismo pessoal, presença, confiança e poder de atração.',
      summary:
        'Uma tiragem envolvente voltada à sua aura de encanto, carisma e presença marcante — revelando como potencializar seu magnetismo natural e atrair olhares e oportunidades.',
      questions: [
        'Como está o seu magnetismo e brilho pessoal atualmente?',
        'O que mais encanta e chama atenção nas pessoas ao seu redor?',
        'Que hábito, energia ou estilo potencializa ainda mais sua presença?',
        'O que está apagando seu brilho e como recuperar sua confiança máxima?',
        'Conselho mágico e prático para ativar seu glamour pessoal.',
      ],
    },
    {
      id: 'aparencia',
      name: 'Aparência',
      price: 'R$ 18,00',
      idealFor: 'Renovar o visual, autoimagem ou descobrir o que realça sua beleza.',
      summary:
        'Leitura leve e inspiradora voltada à estética, autoimagem e expressão visual — perfeita para momentos em que você pensa em mudar o estilo ou realçar sua beleza.',
      questions: [
        'Como você está se enxergando e expressando sua imagem hoje?',
        'Que cores, estilos ou mudanças visuais favorecem sua energia agora?',
        'O que ajuda você a se sentir mais bonita, confiante e autêntica?',
      ],
    },
    {
      id: 'hora-de-mudar',
      name: 'Hora de mudar',
      price: 'R$ 48,00',
      idealFor: 'Quando você sente que precisa transformar a rotina, hábitos ou ciclos.',
      summary:
        'Tiragem profunda de transformação pessoal para identificar o que estagnou na sua vida, dar coragem ao movimento e traçar um plano claro de mudança.',
      questions: [
        'Qual área da sua vida pede transformação urgente agora?',
        'O que está te prendendo à zona de conforto ou ao medo de mudar?',
        'Quais recursos internos você já possui para dar essa virada?',
        'Qual é o primeiro passo concreto para destravar sua nova fase?',
        'O que se abre no seu destino quando você escolhe se movimentar?',
      ],
    },
  ],
};
