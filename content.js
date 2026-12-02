/* Todo o texto do site, em português e inglês. Edite aqui.
   No parágrafo de apresentação, {id} vira o ícone e o nome em destaque. */
window.CONTENT = {
  ui: {
    pt: {
      'intro.hey': 'bem-vindo!',
      'intro.iam': 'eu sou o André Lucas',
      'intro.welcome': 'desenvolvedor full stack',
      'intro.role': 'no Rio de Janeiro',
      'intro.enter': 'entrar',
      'intro.switch': 'switch to english',
      'lang.btn': 'english',
      'theme.dark': 'Mudar para o tema escuro',
      'theme.light': 'Mudar para o tema claro',
      'head.is': 'andré está',
      'stack.title': 'Números',
      'sec.products': 'Produtos',
      'sec.build': 'O que eu construo',
      'sec.path': 'Jornada',
      'sec.security': 'Segurança',
      'sec.open': 'Código aberto',
      'sec.tools': 'Ferramentas',
      'sec.school': 'Formação',
      'open.link': 'ver no GitHub',
      'card.demo': 'ver demonstração',
      'foot.mail': 'e-mail',
      'note.github': 'o código está aqui',
      'cta.mail': 'falar comigo',
      'cta.github': 'ver meu GitHub'
    },
    en: {
      'intro.hey': 'welcome!',
      'intro.iam': "I'm André Lucas",
      'intro.welcome': 'full stack developer',
      'intro.role': 'in Rio de Janeiro',
      'intro.enter': 'enter',
      'intro.switch': 'mudar para português',
      'lang.btn': 'português',
      'theme.dark': 'Switch to dark theme',
      'theme.light': 'Switch to light theme',
      'head.is': 'andré is',
      'stack.title': 'Numbers',
      'sec.products': 'Products',
      'sec.build': 'What I build',
      'sec.path': 'Journey',
      'sec.security': 'Security',
      'sec.open': 'Open source',
      'sec.tools': 'Tools',
      'sec.school': 'Education',
      'open.link': 'view on GitHub',
      'card.demo': 'watch the demo',
      'foot.mail': 'email',
      'note.github': 'the code lives here',
      'cta.mail': 'get in touch',
      'cta.github': 'see my GitHub'
    }
  },

  /* Palavras que se escrevem sozinhas depois de "andré está".
     Cada uma tem a sua cor: a primeira vale no tema claro, a segunda no escuro. */
  doing: [
    { pt: 'construindo', en: 'building', color: ['#3f97ee', '#66b2ff'] },
    { pt: 'ensinando', en: 'teaching', color: ['#ec8a2b', '#ffb366'] },
    { pt: 'se divertindo', en: 'having fun', color: ['#7c6bd6', '#a093ea'] },
    { pt: 'treinando', en: 'lifting', color: ['#3fae62', '#99e699'] },
    { pt: 'lançando', en: 'shipping', color: ['#e2558f', '#ff8fbd'] },
    { pt: 'aprendendo', en: 'learning', color: ['#1fa3a3', '#6fdcd6'] }
  ],

  /* Ícones usados no meio do texto. "img" usa um arquivo, "emoji" usa um emoji; senão vira uma letra colorida. */
  marks: {
    agenzai: { name: 'AgenzAi', img: 'agenzai-icon.png' },
    bipo: { name: 'Bipo', img: 'bipo-icon.png' },
    privify: { name: 'Privify', img: 'privify-icon.png' },
    givaways: { name: 'Givaways.app', img: 'givaways-icon.png' },
    ghostflash: { name: 'GhostFlash', img: 'ghostflash-icon.png' },
    rio: { name: 'Rio de Janeiro', emoji: 'beach_with_umbrella' }
  },
  intro: {
    pt: 'Sou desenvolvedor full stack. Construo produtos de ponta a ponta, da interface ao servidor em produção, com TypeScript, React, Node.js e PostgreSQL. Criei a {agenzai} e o {bipo}, e antes disso o {privify} e o {givaways}, que chegaram a centenas de milhares de pessoas. Moro no {rio}.',
    en: 'I am a full stack developer. I build products end to end, from the interface to the server in production, with TypeScript, React, Node.js and PostgreSQL. I built {agenzai} and {bipo}, and before that {privify} and {givaways}, which reached hundreds of thousands of people. I live in {rio}.'
  },

  /* Capa animada do painel do topo, com conversa e endereços fictícios. */
  cover: {
    pt: {
      channel: 'WhatsApp',
      messages: ['A rua aqui do bairro está sem luz há três dias', 'Em qual rua e bairro você está?', 'Rua das Acácias, no Jardim Primavera'],
      fields: [['Demanda', 'sem luz'], ['Endereço', 'Rua das Acácias'], ['Bairro', 'Jardim Primavera']],
      tags: ['iluminação', 'Jardim Primavera'],
      sentiment: ['Sentimento', 'neutro', 'insatisfeito'],
      map: { layers: 'Camadas', layerItems: ['Mapa de calor', 'Núcleos'], credit: '© Mapbox © OpenStreetMap' },
      core: {
        title: 'Núcleo Jardim Primavera', region: 'Região: Zona Norte', progress: 'Progresso da meta',
        membersLabel: 'Membros do Núcleo', members: ['Lívia M.', 'Caio R.', 'Nina V.', 'Ravi L.']
      },
      voter: { title: 'Eleitor', fields: 'Campos capturados', chat: 'Abrir conversa →' },
      givaways: {
        captions: [
          'Sorteio no Instagram, online e grátis.',
          'Conecte a conta do Instagram.',
          'Escolha a publicação do sorteio.',
          'Os comentários são carregados.',
          'Defina vencedores, suplentes e filtros.',
          'Contagem regressiva...',
          'Vencedor e suplente na hora.',
          'E um certificado público do resultado.'
        ],
        wall: ['+300 mil', 'pessoas já sortearam com a Givaways'],
        tagline: 'sorteios no Instagram usados por mais de 300 mil pessoas',
        result: 'Next.js, NestJS, GraphQL e PostgreSQL'
      },
      bipo: {
        captions: [
          'Segure e fale.',
          'O recado chega na hora, no iPhone e no iPad.',
          'O amigo abriu: a conversa vira ao vivo.',
          'Ao vivo: arraste até o cadeado e fale sem segurar.',
          'Dublagem: o André ouve em português, o Kenji em japonês.',
          'Quer a atenção de alguém? Dê um tap.',
          'O amigo recebe na hora.',
          'E a voz continua sendo a de quem fala.'
        ],
        tagline: 'voz ao vivo entre amigos, dublada no idioma de quem ouve',
        result: 'iPhone e iPad: SwiftUI, Firebase e LiveKit'
      },
      strategic: {
        badges: ['Núcleos', 'Membros', 'Eleitores'],
        layersTitle: 'Camadas',
        layers: ['Núcleos', 'Eleitores', 'Eleitores por estágio', 'Zonas Eleitorais (aprox.)', 'Bairros', 'Resultados'],
        territoryTitle: 'Território',
        search: 'Buscar território...',
        query: 'Bangu', group: 'Bairro', place: 'Bangu',
        total: 'Total', voters: 'eleitores'
      },
      tagline: 'agentes de IA que atendem, cadastram e mapeiam eleitores',
      result: '+10 mil pedidos de material de campanha entregues',
      previews: 'Versões da capa',
      versionNames: [['Tudo', 'AgenzAi, Bipo e Givaways'], ['AgenzAi', 'Só a AgenzAi'], ['Bipo', 'Só o Bipo'], ['Givaways', 'Só o Givaways']]
    },
    en: {
      channel: 'WhatsApp',
      messages: ['Our street has had no lights for three days', 'Which street and neighborhood are you in?', 'Rua das Acácias, in Jardim Primavera'],
      fields: [['Request', 'no lights'], ['Address', 'Rua das Acácias'], ['Neighborhood', 'Jardim Primavera']],
      tags: ['street lighting', 'Jardim Primavera'],
      sentiment: ['Sentiment', 'neutral', 'dissatisfied'],
      map: { layers: 'Layers', layerItems: ['Heatmap', 'Hubs'], credit: '© Mapbox © OpenStreetMap' },
      core: {
        title: 'Jardim Primavera Hub', region: 'Region: North Zone', progress: 'Goal progress',
        membersLabel: 'Hub members', members: ['Lívia M.', 'Caio R.', 'Nina V.', 'Ravi L.']
      },
      voter: { title: 'Voter', fields: 'Captured fields', chat: 'Open conversation →' },
      givaways: {
        captions: [
          'Instagram giveaways, online and free.',
          'Connect the Instagram account.',
          'Pick the giveaway post.',
          'Comments are loaded.',
          'Set winners, runners-up and filters.',
          'Countdown...',
          'Winner and runner-up, instantly.',
          'And a public certificate of the result.'
        ],
        wall: ['300K+', 'people have run a giveaway with Givaways'],
        tagline: 'Instagram giveaways used by more than 300 thousand people',
        result: 'Next.js, NestJS, GraphQL and PostgreSQL'
      },
      bipo: {
        captions: [
          'Hold and talk.',
          'The message lands right away, on iPhone and iPad.',
          'Your friend opened it: now you are live.',
          'Live: slide to the lock and talk hands-free.',
          'Dubbing: André hears Portuguese, Kenji hears Japanese.',
          "Want someone's attention? Send a tap.",
          'Your friend gets it right away.',
          'And the voice is still the speaker\'s own.'
        ],
        tagline: "live voice between friends, dubbed into the listener's language",
        result: 'iPhone and iPad: SwiftUI, Firebase and LiveKit'
      },
      strategic: {
        badges: ['Groups', 'Members', 'Voters'],
        layersTitle: 'Layers',
        layers: ['Groups', 'Voters', 'Voters by stage', 'Electoral zones (approx.)', 'Neighborhoods', 'Results'],
        territoryTitle: 'Territory',
        search: 'Search territory...',
        query: 'Bangu', group: 'Neighborhood', place: 'Bangu',
        total: 'Total', voters: 'voters'
      },
      tagline: 'AI agents that answer, register and map voters',
      result: '10K+ campaign material orders delivered',
      previews: 'Cover versions',
      versionNames: [['All', 'AgenzAi, Bipo and Givaways'], ['AgenzAi', 'AgenzAi only'], ['Bipo', 'Bipo only'], ['Givaways', 'Givaways only']]
    }
  },

  /* Três números logo abaixo da apresentação. "mark" é o ícone do produto (ver marks). */
  stats: [
    { big: { pt: '250 mil', en: '250K' }, text: { pt: 'usuários', en: 'users' }, mark: 'privify' },
    { big: { pt: '+300 mil', en: '300K+' }, text: { pt: 'pessoas usaram', en: 'people used it' }, mark: 'givaways' },
    { big: { pt: '+10 mil', en: '10K+' }, text: { pt: 'pedidos de material de campanha', en: 'campaign material orders' }, mark: 'agenzai' }
  ],

  products: [
    { name: 'AgenzAi', key: 'agenzai', main: true, cover: 2, short: { pt: 'Agentes de IA que atendem eleitores pelo WhatsApp e pelo Telegram.', en: 'AI agents that answer voters over WhatsApp and Telegram.' }, metric: { big: { pt: '+10 mil', en: '10K+' }, text: { pt: 'pedidos de material de campanha', en: 'campaign material orders' } },
      link: 'https://agenzai.io/', when: { pt: '2025 até hoje', en: '2025 to now' },
      stack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Cloudflare'],
      text: { pt: 'Plataforma que desenvolvi de ponta a ponta para lideranças políticas atenderem eleitores em escala pelo WhatsApp e pelo Telegram, com agentes de IA. Cuidei do painel web, da API, do banco e da infraestrutura: produção em mais de um servidor, com troca automática validada.',
              en: 'A platform I built end to end for political leaders to answer voters at scale over WhatsApp and Telegram, with AI agents. I handled the web dashboard, the API, the database and the infrastructure: production on more than one server, with validated failover.' } },
    { name: 'Bipo', key: 'bipo', main: true, cover: 3, short: { pt: 'App iOS de voz ao vivo entre amigos, com dublagem.', en: 'A native iOS app for live voice between friends, with dubbing.' }, link: 'https://bipo.chat/', when: { pt: '2026', en: '2026' },
      stack: ['Swift', 'SwiftUI', 'Firebase', 'LiveKit'],
      text: { pt: 'App iOS nativo que desenvolvi de ponta a ponta: interface em SwiftUI, back-end em Firebase e comunicação em tempo real com LiveKit, incluindo tradução simultânea.',
              en: 'A native iOS app I built end to end: SwiftUI interface, Firebase back end and real-time communication with LiveKit, including live translation.' } },
    { name: 'GhostFlash', key: 'ghostflash', short: { pt: 'Firmware de drones DJI adaptado para operação no Brasil.', en: 'DJI drone firmware adapted for field use in Brazil.' }, when: { pt: '2026', en: '2026' },
      stack: ['Python'],
      text: { pt: 'Firmware de drones DJI adaptado à realidade operacional brasileira, com aplicativo em português para a instalação em campo. Concebido para proteger a localização das equipes de segurança pública.',
              en: 'DJI drone firmware adapted to Brazilian field conditions, with a Portuguese-language app for installing it in the field. Designed to protect the location of public safety teams.' } },
    { name: 'Privify', key: 'privify', metric: { big: { pt: '250 mil', en: '250K' }, text: { pt: 'usuários', en: 'users' } },
      short: { pt: 'Plataforma para criadores de conteúdo.', en: 'A platform for content creators.' }, when: { pt: 'mar 2024 a jan 2026', en: 'Mar 2024 to Jan 2026' },
      text: { pt: 'Plataforma para criadores de conteúdo que chegou a 250 mil usuários. Desenvolvi os fluxos de acesso e de monetização e coordenei as entregas de uma equipe de mais de cinco pessoas.',
              en: 'A platform for content creators that reached 250 thousand users. I built the access and monetization flows and coordinated delivery across a team of more than five people.' } },
    { name: 'Givaways.app', key: 'givaways', cover: 4, metric: { big: { pt: '+300 mil', en: '300K+' }, text: { pt: 'pessoas usaram', en: 'people used it' } },
      short: { pt: 'Sorteios em comentários do Instagram.', en: 'Instagram comment giveaways.' }, link: 'https://givaways.app/', stack: ['TypeScript'], when: { pt: 'abr 2021 a dez 2024', en: 'Apr 2021 to Dec 2024' },
      text: { pt: 'Plataforma de sorteios em comentários do Instagram, usada por mais de 300 mil pessoas. Cuidei de produto, estratégia, time, suporte e crescimento.',
              en: 'An Instagram comment giveaway platform used by more than 300 thousand people. I worked across product, strategy, team, support and growth.' } }
  ],

  /* O que eu construo: áreas de atuação, com o que foi feito de fato em cada uma. */
  areas: [
    { name: { pt: 'Produto web de ponta a ponta', en: 'End-to-end web products' },
      text: { pt: 'Painéis em React e Next.js, APIs em Node.js e Fastify, dados em PostgreSQL e Redis. Na AgenzAi cuidei do painel web, da API, do banco e da infraestrutura.',
              en: 'Dashboards in React and Next.js, APIs in Node.js and Fastify, data in PostgreSQL and Redis. At AgenzAi I handled the web dashboard, the API, the database and the infrastructure.' } },
    { name: { pt: 'IA aplicada', en: 'Applied AI' },
      text: { pt: 'Agentes que conversam em linguagem natural, mantêm o contexto e analisam o sentimento de quem escreve. Uso RAG, embeddings e busca semântica com pgvector, além de transcrição, tradução em streaming e síntese de voz.',
              en: 'Agents that hold natural conversations, keep context and read the sentiment of whoever is writing. I use RAG, embeddings and semantic search with pgvector, plus transcription, streaming translation and speech synthesis.' } },
    { name: { pt: 'Apps iOS', en: 'iOS apps' },
      text: { pt: 'App nativo em SwiftUI, com Firebase no back-end e LiveKit para áudio em tempo real. O Bipo roda em iPhone e iPad.',
              en: 'Native apps in SwiftUI, with a Firebase back end and LiveKit for real-time audio. Bipo runs on iPhone and iPad.' } },
    { name: { pt: 'Infraestrutura e operação', en: 'Infrastructure and operations' },
      text: { pt: 'Produção em mais de um servidor, com balanceamento na Cloudflare, PostgreSQL com Patroni e PgBouncer, Redis Sentinel e troca automática validada. Docker e Linux em Hetzner e AWS.',
              en: 'Production on more than one server, with Cloudflare load balancing, PostgreSQL with Patroni and PgBouncer, Redis Sentinel and validated failover. Docker and Linux on Hetzner and AWS.' } },
    { name: { pt: 'Segurança', en: 'Security' },
      text: { pt: 'Pentest web e de APIs com Burp Suite e Wireshark, classificação por CVSS e relatório de achados. Foram três avaliações em 2026.',
              en: 'Web and API pentesting with Burp Suite and Wireshark, CVSS scoring and written findings. Three assessments in 2026.' } }
  ],

  /* Jornada, em ordem cronológica. */
  journey: [
    { when: { pt: '2019', en: '2019' }, name: { pt: 'Sorteio do Insta, o primeiro produto', en: 'Sorteio do Insta, my first product' },
      text: { pt: 'Vi um influenciador sortear numa ferramenta gringa, que ele pagava para usar, e pensei: por que não criar a minha? Aos 19 anos, contratei um desenvolvedor na Workana, montei o MVP e paguei os primeiros anúncios. Antes disso, trabalhei seis meses numa padaria 24 horas.',
              en: 'I watched an influencer run a giveaway on a foreign tool he paid for, and thought: why not build my own? At 19, I hired a developer on Workana, shipped the MVP and paid for the first ads. Before that, I spent six months working at a 24-hour bakery.' } },
    { when: { pt: 'abr 2021', en: 'Apr 2021' }, name: { pt: 'Fundei a Givaways.app', en: 'Founded Givaways.app' },
      text: { pt: 'O Sorteio do Insta virou Givaways. Cresceu no boca a boca, depois em vídeos no YouTube e em blogs, passou de 300 mil pessoas e faturou entre R$ 600 mil e R$ 700 mil. Liderei produto, estratégia, time, suporte e crescimento. O maior desafio técnico foi a cota da API do Facebook: cada chamada trazia 50 comentários, e os maiores sorteios tinham centenas de milhares. Pausei em dezembro de 2024 para priorizar outros projetos e retomei em 2026.',
              en: 'Sorteio do Insta became Givaways. It grew by word of mouth, then through YouTube videos and blogs, passed 300 thousand people and brought in between R$ 600 and 700 thousand. I led product, strategy, team, support and growth. The hardest technical problem was the Facebook API quota: each call returned 50 comments, and the biggest giveaways had hundreds of thousands. I paused it in December 2024 to focus on other projects and brought it back in 2026.' } },
    { when: { pt: 'mar 2024', en: 'Mar 2024' }, name: { pt: 'Cofundei a Privify', en: 'Co-founded Privify' },
      text: { pt: 'Um amigo com uma agência de criadores de conteúdo viu os clientes dele vendendo em plataformas de fora, e criamos a nossa. Desenvolvi os fluxos de acesso e de monetização e coordenei produto, design, desenvolvimento, QA e suporte. Em menos de dois anos, chegou a 250 mil usuários, com os próprios criadores divulgando seus links.',
              en: 'A friend who ran a content creator agency saw his clients selling on outside platforms, so we built our own. I built the access and monetization flows and coordinated product, design, engineering, QA and support. In under two years it reached 250 thousand users, with creators promoting their own links.' } },
    { when: { pt: '2025', en: '2025' }, name: { pt: 'Criei a AgenzAi', en: 'Built AgenzAi' },
      text: { pt: 'Contas de Instagram caindo mostraram que o seguidor é da plataforma, não de quem ele segue. A AgenzAi dá à liderança política um canal próprio: agentes de IA atendem o eleitor pelo WhatsApp e pelo Telegram, entendem o pedido e o sentimento e organizam cada contato para mensagens segmentadas. Atendemos três campanhas, de propósito, pela responsabilidade. Depois de uma queda, levei a produção para mais de um servidor, e a logística de campo integrada entregou mais de 10 mil pedidos de material.',
              en: "Instagram accounts going down showed that followers belong to the platform, not to the person they follow. AgenzAi gives political leaders a channel of their own: AI agents answer voters over WhatsApp and Telegram, understand the request and the sentiment, and organize every contact for segmented messaging. We served three campaigns, on purpose, because of the responsibility. After an outage, I moved production to more than one server, and the built-in field logistics delivered more than 10 thousand material orders." } },
    { when: { pt: '2026', en: '2026' }, name: { pt: 'Três avaliações de segurança autorizadas', en: 'Three authorized security assessments' },
      text: { pt: 'Pentest web e de APIs numa universidade, num sistema de bilhetagem digital e numa plataforma de verificação de identidade, com 57 achados documentados. O interesse vem de criança, dos filmes de hacker.',
              en: 'Web and API pentesting at a university, a digital ticketing system and an identity verification platform, with 57 documented findings. The interest goes back to childhood and hacker movies.' } },
    { when: { pt: '2026', en: '2026' }, name: { pt: 'Desenvolvi o Bipo', en: 'Built Bipo' },
      text: { pt: 'A ideia veio de um amigo na Rússia: voz ao vivo entre amigos, que cresce sozinha porque cada pessoa chama a outra. Desenvolvi o app iOS de ponta a ponta, com SwiftUI, Firebase e LiveKit. O mais difícil é a dublagem: traduzir em tempo real sem perder o contexto da frase. Já está na App Store, com cerca de 300 usuários sem nenhuma divulgação.',
              en: "The idea came from a friend in Russia: live voice between friends, which spreads on its own because each person invites the next. I built the iOS app end to end, with SwiftUI, Firebase and LiveKit. The hardest part is the dubbing: translating in real time without losing the context of the sentence. It's already on the App Store, with about 300 users and no promotion at all." } },
    { when: { pt: '2026', en: '2026' }, name: { pt: 'GhostFlash', en: 'GhostFlash' },
      text: { pt: 'Adaptei firmware de drones DJI à realidade brasileira, com aplicativo em português para a instalação em campo, para proteger a localização de equipes de segurança pública no Rio. Foram cerca de 90 serviços pagos nos dois primeiros meses.',
              en: 'I adapted DJI drone firmware to Brazilian conditions, with a Portuguese-language app for installing it in the field, to protect the location of public safety teams in Rio. About 90 paid jobs in the first two months.' } },
    { when: { pt: '2026', en: '2026' }, name: { pt: 'AndreClaw, em código aberto', en: 'AndreClaw, open source' },
      text: { pt: 'Assistente de IA para o terminal, com vários provedores de modelo e suporte a modelos locais.',
              en: 'A terminal AI assistant with multiple model providers and support for local models.' } },
    { when: { pt: 'hoje', en: 'now' }, name: { pt: 'Engenharia de Software na UVA', en: 'Software Engineering at UVA' },
      text: { pt: 'Curso em andamento, com conclusão prevista em 2028. Fora do código, faço wakeboard e paraquedismo.', en: 'In progress, graduating in 2028. Away from code, I wakeboard and skydive.' } }
  ],

  security: [
    { name: { pt: 'Sistemas acadêmicos', en: 'Academic systems' }, when: '2026', tag: { pt: '17 achados, CVSS 10,0', en: '17 findings, CVSS 10.0' },
      text: { pt: 'Em pentest autorizado em uma universidade, documentei 17 achados e demonstrei que uma conta de aluno podia obter privilégios de professor (CVSS 10,0). Mapeei 22.060 documentos acadêmicos associados a 4.085 contas de alunos.',
              en: 'In an authorized pentest at a university, I documented 17 findings and showed that a student account could obtain teacher privileges (CVSS 10.0). I mapped 22,060 academic documents linked to 4,085 student accounts.' } },
    { name: { pt: 'Bilhetagem digital', en: 'Digital ticketing' }, when: '2026', tag: { pt: '15 achados, 7 críticos', en: '15 findings, 7 critical' },
      text: { pt: 'Documentei 15 achados, 7 deles críticos, no sistema de bilhetagem digital. Demonstrei acesso indevido a dados de usuários e transferência de saldo entre contas sem autorização.',
              en: 'I documented 15 findings, 7 of them critical, in the digital ticketing system. I demonstrated improper access to user data and unauthorized balance transfers between accounts.' } },
    { name: { pt: 'Verificação de identidade', en: 'Identity verification' }, when: '2026', tag: { pt: '25 achados', en: '25 findings' },
      text: { pt: 'Colaborei na avaliação que documentou 25 achados na plataforma de verificação de identidade, incluindo acesso indevido a documentos e dados biométricos entre clientes.',
              en: 'I contributed to the assessment that documented 25 findings in the identity verification platform, including improper access to documents and biometric data across customers.' } }
  ],

  open: [
    { name: 'AndreClaw', when: '2026', link: 'https://github.com/andrezaolucas/andreclaw',
      text: { pt: 'Assistente de IA para o terminal, com vários provedores de modelo e suporte a modelos locais.',
              en: 'A terminal AI assistant with multiple model providers and support for local models.' } }
  ],

  tools: [
    { pt: 'Full stack e mobile', en: 'Full stack and mobile',
      items: { pt: ['TypeScript', 'Python', 'Swift', 'SQL', 'React', 'Next.js', 'Node.js', 'Fastify', 'FastAPI', 'SwiftUI', 'Firebase'],
               en: ['TypeScript', 'Python', 'Swift', 'SQL', 'React', 'Next.js', 'Node.js', 'Fastify', 'FastAPI', 'SwiftUI', 'Firebase'] } },
    { pt: 'Dados e infraestrutura', en: 'Data and infrastructure',
      items: { pt: ['PostgreSQL', 'Redis', 'SQLite', 'Supabase', 'Docker', 'Linux', 'AWS', 'Hetzner', 'Cloudflare'],
               en: ['PostgreSQL', 'Redis', 'SQLite', 'Supabase', 'Docker', 'Linux', 'AWS', 'Hetzner', 'Cloudflare'] } },
    { pt: 'IA aplicada', en: 'Applied AI',
      items: { pt: ['LLMs', 'agentes de IA', 'RAG', 'embeddings', 'busca semântica com pgvector', 'tool calling', 'análise de sentimento'],
               en: ['LLMs', 'AI agents', 'RAG', 'embeddings', 'semantic search with pgvector', 'tool calling', 'sentiment analysis'] } },
    { pt: 'Modelos e APIs de IA', en: 'AI models and APIs',
      items: { pt: ['Claude', 'OpenAI', 'Gemini', 'Groq', 'Whisper', 'Fish Audio', 'LiveKit'], en: ['Claude', 'OpenAI', 'Gemini', 'Groq', 'Whisper', 'Fish Audio', 'LiveKit'] } },
    { pt: 'Cibersegurança', en: 'Cybersecurity',
      items: { pt: ['pentest web e de APIs', 'Burp Suite', 'Wireshark', 'CVSS', 'documentação de vulnerabilidades'],
               en: ['web and API pentesting', 'Burp Suite', 'Wireshark', 'CVSS', 'vulnerability reporting'] } },
    { pt: 'Idiomas', en: 'Languages',
      items: { pt: ['português nativo', 'inglês básico'], en: ['native Portuguese', 'basic English'] } }
  ],

  /* Ícones pequenos das tecnologias (os mesmos do perfil do GitHub). Nome do item -> arquivo em icons/tech. */
  techIcons: {
    'TypeScript': 'TypeScript', 'Python': 'Python-Dark', 'Swift': 'Swift', 'SwiftUI': 'Swift', 'React': 'React-Dark',
    'Next.js': 'NextJS-Dark', 'Node.js': 'NodeJS-Dark', 'FastAPI': 'FastAPI', 'Firebase': 'Firebase-Dark',
    'PostgreSQL': 'PostgreSQL-Dark', 'Redis': 'Redis-Dark', 'SQLite': 'SQLite', 'Supabase': 'Supabase-Dark',
    'Docker': 'Docker', 'Linux': 'Linux-Dark', 'AWS': 'AWS-Dark', 'Cloudflare': 'Cloudflare-Dark'
  },

  school: [
    { name: { pt: 'Engenharia de Software', en: 'Software Engineering' }, when: { pt: 'conclusão em 2028', en: 'graduating in 2028' },
      text: { pt: 'Universidade Veiga de Almeida, Rio de Janeiro.', en: 'Universidade Veiga de Almeida, Rio de Janeiro.' } }
  ],

  links: {
    mail: 'imandrelucas@gmail.com',
    github: 'https://github.com/andrezaolucas',
    linkedin: 'https://www.linkedin.com/in/andrezaolucas/'
  }
};
