import { CatholicSearchResult } from '../types/catholic';

export const CURATED_TERMS: Record<string, CatholicSearchResult> = {
  eucaristia: {
    term: 'Eucaristia e Transubstanciação',
    latinTerm: 'Eucharistia / Transsubstantiatio',
    etymology:
      'Do grego εὐχαριστία (eucharistía), que significa "ação de graças", e do latim transsubstantiatio ("mudança de substância").',
    summary:
      'A Eucaristia é "fonte e ápice de toda a vida cristã" (Lumen Gentium, 11). Pela consagração do pão e do vinho, opera-se a conversão de toda a substância do pão na substância do Corpo de Cristo nosso Senhor e de toda a substância do vinho na substância do seu Sangue; a Igreja Católica chama apropriadamente a esta mudança Transubstanciação, permanecendo apenas as espécies (aparências sensíveis) do pão e do vinho.',
    relatedTerms: [
      'Graça Santificante',
      'Santa Missa',
      'Sacramentos',
      'Purgatório',
      'Santíssima Trindade',
    ],
    bibleReferences: [
      {
        reference: 'João 6, 51-56',
        book: 'Evangelho segundo São João',
        testament: 'Novo Testamento',
        quote:
          '«Eu sou o pão vivo que desceu do céu. Quem comer deste pão viverá eternamente; e o pão que Eu darei é a minha carne pela vida do mundo. [...] Pois a minha carne é verdadeira comida e o meu sangue é verdadeira bebida.»',
        commentary:
          'Discurso do Pão da Vida na sinagoga de Cafarnaum, onde Cristo afirma o realismo sacramental de sua Carne e Sangue.',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-ioannem_lt.html#6',
      },
      {
        reference: 'Lucas 22, 19-20',
        book: 'Evangelho segundo São Lucas',
        testament: 'Novo Testamento',
        quote:
          '«Tomando o pão, deu graças, partiu-o e deu-lho, dizendo: "Isto é o meu corpo, que é entregue por vós; fazei isto em memória de mim." Do mesmo modo, depois da ceia, tomou o cálice, dizendo: "Este cálice é a Nova Aliança no meu sangue..."»',
        commentary:
          'Narrativa da Instituição da Eucaristia na Última Ceia e mandato sacerdotal ("fazei isto em memória de mim").',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-lucam_lt.html#22',
      },
      {
        reference: '1 Coríntios 11, 23-29',
        book: 'Primeira Epístola aos Coríntios',
        testament: 'Novo Testamento',
        quote:
          '«Portanto, todo aquele que comer o pão ou beber o cálice do Senhor indignamente será réu do corpo e do sangue do Senhor. Examine-se cada qual a si mesmo e, assim, coma desse pão e beba desse cálice.»',
        commentary:
          'O testemunho escrito mais antigo da tradição eucarística, sublinhando a Presença Real e a necessidade do estado de graça para comungar.',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_epist-i-corinthios_lt.html#11',
      },
      {
        reference: 'Êxodo 12, 1-14; 16, 14-15',
        book: 'Livro do Êxodo',
        testament: 'Antigo Testamento',
        quote:
          '«Quando a camada de orvalho se evaporou, apareceu sobre a superfície do deserto uma coisa fina e granulosa... Moisés disse-lhes: "Este é o pão que o Senhor vos dá como alimento."»',
        commentary:
          'Prefigurações veterotestamentárias da Eucaristia: o cordeiro pascal e o Maná no deserto (tipologia bíblica).',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_vt_exodus_lt.html#16',
      },
    ],
    catechismReferences: [
      {
        paragraphs: 'CIC § 1322 - 1327',
        part: 'Segunda Parte: A Celebração do Mistério Cristão',
        section: 'Segunda Seção: Os Sete Sacramentos da Igreja — Cap. I, Art. 3',
        quote:
          '«A Eucaristia é "fonte e ápice de toda a vida cristã". Os demais sacramentos, assim como todos os ministérios eclesiásticos e obras de apostolado, estão unidos à Eucaristia e a ela se ordenam, pois a sagrada Eucaristia contém todo o bem espiritual da Igreja, a saber, o próprio Cristo, nossa Páscoa.»',
        explanation:
          'Apresenta o lugar central da Eucaristia na economia da salvação, sintetizando o ensinamento do Concílio Vaticano II.',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p2s2cap1_1210-1419_po.html',
      },
      {
        paragraphs: 'CIC § 1373 - 1381',
        part: 'Segunda Parte: A Celebração do Mistério Cristão',
        section:
          'A Presença de Cristo pelo Poder de sua Palavra e do Espírito Santo',
        quote:
          '«No santíssimo sacramento da Eucaristia estão "contidos verdadeira, real e substancialmente o Corpo e o Sangue, juntamente com a alma e a divindade de Nosso Senhor Jesus Cristo e, por conseguinte, o Cristo todo".»',
        explanation:
          'Onde encontrar no Catecismo a definição dogmática exata da Presença Real e da Transubstanciação, citando o Concílio de Trento.',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p2s2cap1_1210-1419_po.html',
      },
    ],
    vaticanArchiveReferences: [
      {
        title:
          'Concílio de Trento — Sessão XIII: Decreto sobre a Santíssima Eucaristia',
        documentType: 'Concílio Ecumênico (Definição Dogmática)',
        authorOrPope: 'Papa Júlio III / Padres Conciliares',
        year: '1551',
        sectionOrCanon: 'Cap. IV e Cânones 1-4 (Denzinger-Hünermann 1635-1661)',
        excerpt:
          'Define solenemente a presença verdadeira, real e substancial de Cristo sob as espécies consagradas e declara sumamente apropriado o termo Transubstanciação.',
        externalUrl:
          'https://www.vatican.va/archive/hist_councils/ii_vatican_council/index_po.htm',
      },
      {
        title: 'Carta Encíclica Mysterium Fidei',
        documentType: 'Carta Encíclica',
        authorOrPope: 'Papa São Paulo VI',
        year: '1965',
        sectionOrCanon: 'n. 46 - 55',
        excerpt:
          'Reafirma a doutrina tradicional da transubstanciação e do culto eucarístico contra tentativas reducionistas de explicá-la apenas como transignificação ou transfinalização.',
        externalUrl:
          'https://www.vatican.va/content/paul-vi/pt/encyclicals/documents/hf_p-vi_enc_03091965_mysterium.html',
      },
      {
        title: 'Carta Encíclica Ecclesia de Eucharistia',
        documentType: 'Carta Encíclica',
        authorOrPope: 'Papa São João Paulo II',
        year: '2003',
        sectionOrCanon: 'Cap. I - VI (n. 1 - 62)',
        excerpt:
          'Exposição magistral sobre como a Igreja vive da Eucaristia, abordando o mistério da fé, a edificação da Igreja, a apostolicidade e Maria como "Mulher Eucarística".',
        externalUrl:
          'https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_20030417_eccl-de-euch.html',
      },
    ],
    bookReferences: [
      {
        title: 'Suma Teológica — Parte III, Questões 73 a 83',
        author: 'São Tomás de Aquino',
        era: 'Escolástica (Séc. XIII)',
        whereToFind:
          'Tertia Pars (IIIª), q. 75 (Sobre a conversão do pão e do vinho no Corpo e Sangue de Cristo)',
        relevance:
          'Obra-prima teológica que explica filosoficamente e teologicamente a distinção entre substância e acidentes na Eucaristia.',
        searchUrl: 'https://www.corpusthomisticum.org/sth4073.html',
      },
      {
        title: 'Visitas ao Santíssimo Sacramento e a Maria Santíssima',
        author: 'Santo Afonso Maria de Ligório',
        era: 'Espiritualidade Clássica (Séc. XVIII)',
        whereToFind:
          '31 Visitas Espirituais para cada dia do mês + Ato de Comunhão Espiritual',
        relevance:
          'Um dos livros de piedade eucarística mais difundidos na história da Igreja para oração diante do Sacrário.',
        searchUrl:
          'https://www.google.com/search?q=Visitas+ao+Santissimo+Sacramento+Santo+Afonso+de+Ligorio',
      },
    ],
    mediaSection: {
      hashtags: [
        '#Eucaristia',
        '#SantissimoSacramento',
        '#Transubstanciacao',
        '#CorpusChristi',
        '#IgrejaCatolica',
        '#SantaMissa',
        '#AdoracaoEucaristica',
        '#PresencaReal',
      ],
      podcasts: [
        {
          title: 'A Verdadeira Presença de Cristo na Eucaristia',
          showOrHost: 'Padre Paulo Ricardo (Homilia Diária & Curso de Teologia)',
          description:
            'Explicação magistral sobre o realismo sacramental de João 6 e a doutrina católica da transubstanciação.',
          spotifySearchUrl:
            'https://open.spotify.com/search/padre%20paulo%20ricardo%20eucaristia%20transubstanciacao/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=padre+paulo+ricardo+eucaristia',
        },
        {
          title: 'O Mistério da Eucaristia e a Santa Missa',
          showOrHost: 'SantoFlow Podcast / Pe. Mike Schmitz',
          description:
            'Entrevista e meditação profunda sobre o sacrifício eucarístico e o poder da comunhão frequente.',
          spotifySearchUrl:
            'https://open.spotify.com/search/santoflow%20eucaristia%20santa%20missa/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=santoflow+eucaristia',
        },
      ],
      youtubeVideos: [
        {
          title: 'O que é a Transubstanciação? A Presença Real Explicada',
          channelOrType: 'Padre Paulo Ricardo (Teologia Dogmática)',
          description:
            'Vídeo detalhado explicando a diferença aristotélico-tomista entre substância e acidentes na Eucaristia.',
          searchUrl:
            'https://www.youtube.com/results?search_query=padre+paulo+ricardo+transubstanciacao+eucaristia',
          suggestedQuery: 'padre paulo ricardo transubstanciacao eucaristia',
        },
        {
          title: 'Catequese Eucarística e Milagres Eucarísticos no Mundo',
          channelOrType: 'Canção Nova & Vatican News em Português',
          description:
            'Documentários, celebrações solenes e investigações científicas sobre os milagres eucarísticos reconhecidos pela Igreja.',
          searchUrl:
            'https://www.youtube.com/results?search_query=milagres+eucaristicos+cancao+nova+vaticano',
          suggestedQuery: 'milagres eucaristicos cancao nova vaticano',
        },
        {
          title: 'Como Adorar o Santíssimo Sacramento com Fruto Espiritual',
          channelOrType: 'Frei Gilson / Instituto Hesed',
          description:
            'Guia e oração de adoração diante de Jesus no Sacrário e no Ostensório.',
          searchUrl:
            'https://www.youtube.com/results?search_query=frei+gilson+adoracao+santissimo+sacramento',
          suggestedQuery: 'frei gilson adoracao santissimo sacramento',
        },
      ],
    },
    generatedByAI: true,
  },

  graca: {
    term: 'Graça Santificante e Justificação',
    latinTerm: 'Gratia Sanctificans / Iustificatio',
    etymology:
      'Do latim gratia (favor gratuito, dom imerecido) e do grego χάρις (cháris).',
    summary:
      'A graça é o favor e socorro gratuito que Deus nos dá para respondermos ao seu chamado de nos tornarmos filhos de Deus por adoção e participantes da natureza divina (2 Pd 1, 4). A graça santificante (ou habitual) é um dom sobrenatural permanente que aperfeiçoa a própria alma para capacitá-la a viver com Deus e agir por seu amor, distinguindo-se das graças atuais (auxílios pontuais para a conversão e o bem).',
    relatedTerms: [
      'Eucaristia',
      'Santo Batismo',
      'Purgatório',
      'Santíssima Trindade',
      'Confissão',
    ],
    bibleReferences: [
      {
        reference: '2 Pedro 1, 3-4',
        book: 'Segunda Epístola de São Pedro',
        testament: 'Novo Testamento',
        quote:
          '«Por elas nos foram dadas as preciosas e grandíssimas promessas, a fim de que por elas vos torneis participantes da natureza divina, tendo fugido da corrupção que pela concupiscência há no mundo.»',
        commentary:
          'Texto clássico sobre a divinização (theosis) da alma pela graça santificante.',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_epist-ii-petri_lt.html#1',
      },
      {
        reference: 'Romanos 5, 1-5; 8, 14-17',
        book: 'Epístola aos Romanos',
        testament: 'Novo Testamento',
        quote:
          '«Justificados, pois, pela fé, estamos em paz com Deus por nosso Senhor Jesus Cristo... porque o amor de Deus foi derramado em nossos corações pelo Espírito Santo que nos foi dado.»',
        commentary:
          'São Paulo expõe a justificação interior e a filiação adotiva operada pela habitação do Espírito Santo.',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_epist-romanos_lt.html#5',
      },
    ],
    catechismReferences: [
      {
        paragraphs: 'CIC § 1987 - 2005',
        part: 'Terceira Parte: A Vida em Cristo',
        section: 'Primeira Seção, Cap. III, Art. 2: Graça e Justificação',
        quote:
          '«A graça é uma participação na vida de Deus. Introduz-nos na intimidade da vida trinitária: pelo Batismo, o cristão participa da graça de Cristo, Cabeça de seu Corpo.»',
        explanation:
          'Seção completa do Catecismo dedicada à Justificação, Graça Habitual/Santificante, Graças Atuais, Carismas e Mérito.',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p3s1c3a2_1987-2029_po.html',
      },
    ],
    vaticanArchiveReferences: [
      {
        title:
          'Concílio de Trento — Sessão VI: Decreto sobre a Justificação',
        documentType: 'Concílio Ecumênico (Definição Dogmática)',
        authorOrPope: 'Papa Paulo III / Padres Conciliares',
        year: '1547',
        sectionOrCanon: 'Capítulos I a XVI e 33 Cânones (DH 1520-1583)',
        excerpt:
          'Ensina que a justificação não é mera imputação externa, mas verdadeira renovação e santificação interior do homem pela recepção voluntária da graça.',
        externalUrl:
          'https://www.vatican.va/archive/hist_councils/ii_vatican_council/index_po.htm',
      },
    ],
    bookReferences: [
      {
        title: 'Tratado da Graça (De Gratia et Libero Arbitrio)',
        author: 'Santo Agostinho de Hipona ("Doctor Gratiae")',
        era: 'Patrística (Séc. V)',
        whereToFind:
          'Obras Antipelagianas — Sobre o Espírito e a Letra; Sobre a Natureza e a Graça',
        relevance:
          'Fundamentou toda a doutrina católica ocidental sobre a gratuidade da graça divina em harmonia com o livre-arbítrio.',
        searchUrl:
          'https://www.google.com/search?q=Santo+Agostinho+A+Graca+e+a+Liberdade',
      },
    ],
    mediaSection: {
      hashtags: [
        '#GracaSantificante',
        '#Justificacao',
        '#VidaSobrenatural',
        '#EstadoDeGraca',
        '#TeologiaCatolica',
        '#Santidade',
        '#ConcilioDeTrento',
      ],
      podcasts: [
        {
          title: 'O Que Significa Viver em Estado de Graça?',
          showOrHost: 'Padre Paulo Ricardo (Podcast Resposta Católica)',
          description:
            'A importância vital da graça habitual para a salvação eterna e como ela se perde pelo pecado mortal.',
          spotifySearchUrl:
            'https://open.spotify.com/search/padre%20paulo%20ricardo%20estado%20de%20graca/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=padre+paulo+ricardo+estado+de+graca',
        },
      ],
      youtubeVideos: [
        {
          title: 'Graça Atual vs Graça Santificante: Qual a Diferença?',
          channelOrType: 'Padre Paulo Ricardo / Catequese Dogmática',
          description:
            'Aula teológica explicando a distinção escolástica dos tipos de graça.',
          searchUrl:
            'https://www.youtube.com/results?search_query=padre+paulo+ricardo+graca+atual+graca+santificante',
          suggestedQuery: 'padre paulo ricardo graca atual graca santificante',
        },
        {
          title: 'Como Vencer o Pecado e Permanecer na Amizade com Deus',
          channelOrType: 'Frei Gilson & Canção Nova',
          description:
            'Exortação pastoral sobre oração e vigilância para manter o estado de graça.',
          searchUrl:
            'https://www.youtube.com/results?search_query=frei+gilson+permanecer+na+graca+de+deus',
          suggestedQuery: 'frei gilson permanecer na graca de deus',
        },
      ],
    },
    generatedByAI: true,
  },

  trindade: {
    term: 'Santíssima Trindade',
    latinTerm: 'Sanctissima Trinitas',
    etymology:
      'Do latim trinitas (tríade, unidade de três), termo cunhado no Ocidente por Tertuliano no século II/III.',
    summary:
      'O mistério da Santíssima Trindade é o mistério central da fé e da vida cristã: um só Deus em três Pessoas distintas e coeternas — Pai, Filho e Espírito Santo — que possuem uma única e mesma natureza ou substância divina (consubstanciais), distinguindo-se realmente entre si apenas pelas relações de origem.',
    relatedTerms: [
      'Espírito Santo',
      'Eucaristia',
      'Graça Santificante',
      'Santo Batismo',
      'Credo',
    ],
    bibleReferences: [
      {
        reference: 'Mateus 28, 19',
        book: 'Evangelho segundo São Mateus',
        testament: 'Novo Testamento',
        quote:
          '«Ide, portanto, fazei discípulos de todas as nações, batizando-os em nome do Pai, e do Filho, e do Espírito Santo.»',
        commentary:
          'Fórmula batismal trinitária: "em nome" (no singular, indicando a única essência divina) do Pai, do Filho e do Espírito Santo.',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-matthaeum_lt.html#28',
      },
    ],
    catechismReferences: [
      {
        paragraphs: 'CIC § 232 - 267',
        part: 'Primeira Parte: A Profissão da Fé',
        section:
          'Segunda Seção, Cap. I: Creio em Deus Pai — O Pai, o Filho e o Espírito Santo',
        quote:
          '«A Trindade é Una. Não confessamos três deuses, mas um só Deus em três pessoas: "a Trindade consubstancial".»',
        explanation:
          'Explica o dogma trinitário, substância/essência, pessoa/hipóstase e relações divinas.',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p1s2c1_198-421_po.html',
      },
    ],
    vaticanArchiveReferences: [
      {
        title:
          'Primeiro Concílio de Niceia (325) e Primeiro Concílio de Constantinopla (381)',
        documentType: 'Concílios Ecumênicos',
        authorOrPope: 'Padres Conciliares',
        year: '325 / 381',
        sectionOrCanon: 'Símbolo Niceno-Constantinopolitano (DH 125 / 150)',
        excerpt:
          'Define a consubstancialidade do Filho com o Pai e a divindade do Espírito Santo.',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p1s2_185-197_po.html',
      },
    ],
    bookReferences: [
      {
        title: 'De Trinitate (A Trindade)',
        author: 'Santo Agostinho de Hipona',
        era: 'Patrística (Séc. V)',
        whereToFind: 'Livros I a XV',
        relevance:
          'A maior obra patrística ocidental sobre a Santíssima Trindade.',
        searchUrl:
          'https://www.google.com/search?q=De+Trinitate+Santo+Agostinho',
      },
    ],
    mediaSection: {
      hashtags: [
        '#SantissimaTrindade',
        '#PaiFilhoEspiritoSanto',
        '#DogmaTrinitario',
        '#CredoNiceno',
        '#DeusUnoETrino',
        '#TeologiaDogmatica',
        '#IgrejaCatolica',
      ],
      podcasts: [
        {
          title: 'O Mistério de Deus Uno e Trino',
          showOrHost: 'Padre Paulo Ricardo (Curso Teológico)',
          description:
            'Como entender filosoficamente as relações de origem e as três Pessoas divinas sem cair em triteísmo ou modalismo.',
          spotifySearchUrl:
            'https://open.spotify.com/search/padre%20paulo%20ricardo%20santissima%20trindade/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=padre+paulo+ricardo+trindade',
        },
      ],
      youtubeVideos: [
        {
          title: 'A Santíssima Trindade Explicada com São Tomás e Santo Agostinho',
          channelOrType: 'Padre Paulo Ricardo & Canção Nova',
          description:
            'As analogias da alma humana (memória, inteligência e vontade) e as Escrituras.',
          searchUrl:
            'https://www.youtube.com/results?search_query=padre+paulo+ricardo+santissima+trindade+explicada',
          suggestedQuery: 'padre paulo ricardo santissima trindade explicada',
        },
      ],
    },
    generatedByAI: true,
  },

  purgatorio: {
    term: 'Purgatório e Comunhão dos Santos',
    latinTerm: 'Purgatorium / Communio Sanctorum',
    etymology: 'Do latim purgatorium ("lugar ou estado de purificação").',
    summary:
      'Os que morrem na graça e amizade de Deus, mas não estão perfeitamente purificados das penas temporais ou pecados veniais, passam após a morte por uma purificação final (Purgatório) a fim de obterem a santidade necessária para entrar na alegria do Céu. Pela Comunhão dos Santos, os fiéis podem ajudá-los com orações, indulgências e o Santo Sacrifício da Missa.',
    relatedTerms: [
      'Eucaristia',
      'Indulgências',
      'Confissão',
      'Santa Missa',
      'Escatologia',
    ],
    bibleReferences: [
      {
        reference: '2 Macabeus 12, 42-46; 1 Coríntios 3, 11-15',
        book: '2 Macabeus / 1 Coríntios',
        testament: 'Antigo Testamento',
        quote:
          '«Santo e salutar é o pensamento de orar pelos mortos, para que sejam livres dos seus pecados.» (2 Mc 12, 46)',
        commentary:
          'Fundamento bíblico da oração pelos defuntos e da salvação "como através do fogo".',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_vt_ii-maccabaeorum_lt.html#12',
      },
    ],
    catechismReferences: [
      {
        paragraphs: 'CIC § 1030 - 1032; § 1471 - 1479',
        part: 'Primeira Parte: A Profissão da Fé',
        section: 'A Purificação Final ou Purgatório e as Indulgências',
        quote:
          '«Os que morrem na graça e na amizade de Deus, mas não estão completamente purificados, passam por uma purificação...»',
        explanation:
          'Doutrina católica sobre o Purgatório, sufrágios e tesouro das indulgências.',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p1s2cap3_683-1065_po.html',
      },
    ],
    vaticanArchiveReferences: [
      {
        title: 'Carta Encíclica Spe Salvi (n. 45 - 48)',
        documentType: 'Carta Encíclica',
        authorOrPope: 'Papa Bento XVI',
        year: '2007',
        sectionOrCanon: 'n. 45 - 48',
        excerpt:
          'Meditação sobre o Juízo e o Purgatório: o próprio Cristo como o fogo purificador do amor.',
        externalUrl:
          'https://www.vatican.va/content/benedict-xvi/pt/encyclicals/documents/hf_ben-xvi_enc_20071130_spe-salvi.html',
      },
    ],
    bookReferences: [
      {
        title: 'Tratado do Purgatório',
        author: 'Santa Catarina de Gênova',
        era: 'Mística Renascentista (Séc. XV/XVI)',
        whereToFind: 'Capítulos I a XVII',
        relevance:
          'Clássico da mística católica sobre a alegria e a purificação de amor no Purgatório.',
        searchUrl:
          'https://www.google.com/search?q=Tratado+do+Purgatorio+Santa+Catarina+de+Genova',
      },
    ],
    mediaSection: {
      hashtags: [
        '#Purgatorio',
        '#ComunhaoDosSantos',
        '#SufragioPelosDefuntos',
        '#AlmasDoPurgatorio',
        '#Indulgencias',
        '#EscatologiaCatolica',
        '#SantaMissa',
      ],
      podcasts: [
        {
          title: 'O Purgatório Existe na Bíblia? Doutrina e Exegese',
          showOrHost: 'Padre Paulo Ricardo / Resposta Católica',
          description:
            'As evidências bíblicas no Antigo e Novo Testamento e a caridade de rezar pelas almas.',
          spotifySearchUrl:
            'https://open.spotify.com/search/padre%20paulo%20ricardo%20purgatorio/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=padre+paulo+ricardo+purgatorio',
        },
      ],
      youtubeVideos: [
        {
          title: 'Tudo Sobre o Purgatório: O Que é e Como Socorrer as Almas',
          channelOrType: 'Padre Paulo Ricardo & Frei Gilson',
          description:
            'Vídeo explicativo sobre as penas temporais, as indulgências e o Santo Sacrifício da Missa.',
          searchUrl:
            'https://www.youtube.com/results?search_query=padre+paulo+ricardo+purgatorio+explicacao',
          suggestedQuery: 'padre paulo ricardo purgatorio explicacao',
        },
        {
          title: 'Visões dos Santos sobre o Purgatório',
          channelOrType: 'Canção Nova / Instituto Hesed',
          description:
            'Os relatos de Santa Catarina de Gênova, Padre Pio e Santa Faustina.',
          searchUrl:
            'https://www.youtube.com/results?search_query=santos+visoes+do+purgatorio+catolico',
          suggestedQuery: 'santos visoes do purgatorio catolico',
        },
      ],
    },
    generatedByAI: true,
  },

  maria: {
    term: 'Mariologia e Dogmas Marianos',
    latinTerm: 'Theotokos / Mater Dei / Immaculata Conceptio / Assumptio',
    etymology:
      'Do grego Θεοτόκος (Theotókos, "Mãe de Deus"), proclamado no Concílio de Éfeso (431).',
    summary:
      'A Mariologia estuda o papel singular da Virgem Maria na história da salvação. A Igreja professa quatro dogmas marianos: a Maternidade Divina (Theotokos), a Virgindade Perpétua, a Imaculada Conceição e a Assunção Gloriosa em corpo e alma ao Céu.',
    relatedTerms: [
      'Santo Rosário',
      'Santíssima Trindade',
      'Eucaristia',
      'Graça Santificante',
      'Oração',
    ],
    bibleReferences: [
      {
        reference: 'Lucas 1, 28.42-48; Gênesis 3, 15',
        book: 'Evangelho segundo São Lucas / Livro do Gênesis',
        testament: 'Novo Testamento',
        quote:
          '«Ave, cheia de graça, o Senhor é contigo!... Donde me vem esta honra de vir a mim a Mãe do meu Senhor?» (Lc 1, 28.43)',
        commentary:
          'Base da Imaculada Conceição ("cheia de graça") e da Maternidade Divina ("Mãe do meu Senhor").',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-lucam_lt.html#1',
      },
    ],
    catechismReferences: [
      {
        paragraphs: 'CIC § 487 - 511; § 963 - 975',
        part: 'Primeira Parte: A Profissão da Fé',
        section: 'Maria — Mãe de Cristo, Mãe da Igreja e os Dogmas Marianos',
        quote:
          '«O que a fé católica crê a respeito de Maria funda-se no que crê a respeito de Cristo, mas o que ensina sobre Maria ilumina, por sua vez, a sua fé em Cristo.»',
        explanation:
          'Tratado do Catecismo sobre a Maternidade Divina, Virgindade, Imaculada Conceição, Assunção e culto de hiperdulia.',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p1s2c2_422-682_po.html',
      },
    ],
    vaticanArchiveReferences: [
      {
        title: 'Constituição Dogmática Lumen Gentium — Capítulo VIII',
        documentType: 'Concílio Vaticano II',
        authorOrPope: 'Papa São Paulo VI',
        year: '1964',
        sectionOrCanon: 'Cap. VIII, n. 52 - 69',
        excerpt:
          'Síntese solene do Concílio Vaticano II sobre Nossa Senhora no mistério de Cristo e da Igreja.',
        externalUrl:
          'https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_po.html',
      },
    ],
    bookReferences: [
      {
        title: 'Tratado da Verdadeira Devoção à Santíssima Virgem',
        author: 'São Luís Maria Grignion de Montfort',
        era: 'Espiritualidade Clássica (Séc. XVIII)',
        whereToFind: 'Capítulos I a VIII e Consagração Total (Totus Tuus)',
        relevance:
          'Obra mestra que inspirou o lema e a vida de São João Paulo II.',
        searchUrl:
          'https://www.google.com/search?q=Tratado+da+Verdadeira+Devocao+a+Santissima+Virgem',
      },
    ],
    mediaSection: {
      hashtags: [
        '#NossaSenhora',
        '#Mariologia',
        '#ImaculadaConceicao',
        '#Theotokos',
        '#AssuncaoDeMaria',
        '#SantoRosario',
        '#TotusTuus',
        '#VirgemMaria',
      ],
      podcasts: [
        {
          title: 'Os Quatro Dogmas Marianos Explicados',
          showOrHost: 'Padre Paulo Ricardo (Curso de Mariologia)',
          description:
            'Aprofundamento teológico e patrístico de cada dogma proclamado pela Igreja sobre a Mãe de Deus.',
          spotifySearchUrl:
            'https://open.spotify.com/search/padre%20paulo%20ricardo%20dogmas%20marianos/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=padre+paulo+ricardo+mariologia',
        },
        {
          title: 'Consagração a Nossa Senhora pelo Método de São Luís de Montfort',
          showOrHost: 'SantoFlow Podcast / Pe. Leonardo Holtz',
          description:
            'Tudo o que você precisa saber para viver a escravidão de amor à Virgem Santíssima.',
          spotifySearchUrl:
            'https://open.spotify.com/search/santoflow%20consagracao%20nossa%20senhora/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=santoflow+consagracao+maria',
        },
      ],
      youtubeVideos: [
        {
          title: 'Maria na Bíblia e a Resposta aos Protestantes',
          channelOrType: 'Padre Paulo Ricardo / Apologética Mariana',
          description:
            'Defesa bíblica completa da Virgindade Perpétua e da Maternidade Espiritual de Maria.',
          searchUrl:
            'https://www.youtube.com/results?search_query=padre+paulo+ricardo+maria+na+biblia',
          suggestedQuery: 'padre paulo ricardo maria na biblia',
        },
        {
          title: 'Como Rezar o Terço e Meditar os Mistérios do Rosário',
          channelOrType: 'Frei Gilson / Instituto Hesed',
          description:
            'Oração do Santo Rosário contemplativo na escola da Bem-Aventurada Virgem Maria.',
          searchUrl:
            'https://www.youtube.com/results?search_query=frei+gilson+santo+rosario+completo',
          suggestedQuery: 'frei gilson santo rosario completo',
        },
      ],
    },
    generatedByAI: true,
  },

  confissao: {
    term: 'Sacramento da Penitência e Reconciliação (Confissão)',
    latinTerm: 'Sacramentum Paenitentiae et Reconciliationis',
    etymology: 'Do latim paenitentia e confessio.',
    summary:
      'Sacramento de cura instituído por Jesus Cristo ressuscitado (Jo 20, 22-23) para perdoar os pecados cometidos após o Batismo. Compõe-se dos atos do penitente (exame de consciência, contrição, propósito de não mais pecar, confissão auricular ao sacerdote e satisfação/penitência) e da absolvição sacramental in persona Christi.',
    relatedTerms: [
      'Graça Santificante',
      'Eucaristia',
      'Purgatório',
      'Santo Batismo',
      'Indulgências',
    ],
    bibleReferences: [
      {
        reference: 'João 20, 21-23; 2 Coríntios 5, 18-20',
        book: 'Evangelho segundo São João / 2 Coríntios',
        testament: 'Novo Testamento',
        quote:
          '«Recebei o Espírito Santo. Àqueles a quem perdoardes os pecados, ser-lhes-ão perdoados; e àqueles a quem os retiverdes, ser-lhes-ão retidos.» (Jo 20, 22-23)',
        commentary:
          'Instituição da confissão na tarde da Ressurreição: o poder de reter ou perdoar exige confissão auricular.',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-ioannem_lt.html#20',
      },
    ],
    catechismReferences: [
      {
        paragraphs: 'CIC § 1422 - 1498',
        part: 'Segunda Parte: A Celebração do Mistério Cristão',
        section: 'O Sacramento da Penitência e da Reconciliação',
        quote:
          '«Aqueles que se aproximam do sacramento da Penitência obtêm da misericórdia de Deus o perdão da ofensa feita a Ele e são reconciliados com a Igreja...»',
        explanation:
          'Cobre a contrição perfeita e imperfeita, a confissão íntegra dos pecados mortais e a inviolabilidade absoluta do sigilo sacramental (§ 1467).',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p2s2cap2_1420-1532_po.html',
      },
    ],
    vaticanArchiveReferences: [
      {
        title: 'Código de Direito Canônico — Cânones 959 a 997',
        documentType: 'Direito Canônico',
        authorOrPope: 'Papa São João Paulo II',
        year: '1983',
        sectionOrCanon: 'Cân. 959 - 997',
        excerpt:
          'Regulamenta o ministro, o sigilo sacramental absoluto (Cân. 983) e o dever da confissão anual dos pecados graves.',
        externalUrl:
          'https://www.vatican.va/archive/cod-iuris-canonici/portuguese/codex-iuris-canonici_po.pdf',
      },
    ],
    bookReferences: [
      {
        title: 'Prática do Confessor',
        author: 'Santo Afonso Maria de Ligório',
        era: 'Teologia Moral (Séc. XVIII)',
        whereToFind: 'Guia para o Exame de Consciência e acolhimento dos penitentes',
        relevance:
          'Obra clássica do Padroeiro dos Confessores e Teólogos Morais.',
        searchUrl:
          'https://www.google.com/search?q=Pratica+do+Confessor+Santo+Afonso+de+Ligorio',
      },
    ],
    mediaSection: {
      hashtags: [
        '#Confissao',
        '#SacramentoDaReconciliacao',
        '#MisericordiaDivina',
        '#PerdaoDosPecados',
        '#ExameDeConsciencia',
        '#Penitencia',
        '#GracaDeDeus',
      ],
      podcasts: [
        {
          title: 'Como Fazer uma Boa Confissão: Exame de Consciência Prático',
          showOrHost: 'Padre Paulo Ricardo / Resposta Católica',
          description:
            'Os cinco passos para uma confissão santa: exame, contrição, propósito, confissão e satisfação.',
          spotifySearchUrl:
            'https://open.spotify.com/search/padre%20paulo%20ricardo%20como%20se%20confessar/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=padre+paulo+ricardo+confissao',
        },
      ],
      youtubeVideos: [
        {
          title: 'Guia Completo para Confissão: Perca o Medo e Confesse-se Bem',
          channelOrType: 'Padre Paulo Ricardo / Catequese',
          description:
            'Instruções sobre a contrição, a vergonha do confessionário e a certeza do perdão de Deus.',
          searchUrl:
            'https://www.youtube.com/results?search_query=padre+paulo+ricardo+como+fazer+uma+boa+confissao',
          suggestedQuery: 'padre paulo ricardo como fazer uma boa confissao',
        },
        {
          title: 'O Cura d’Ars e o Poder do Sacramento da Misericórdia',
          channelOrType: 'Canção Nova & Santos da Igreja',
          description:
            'Documentário sobre São João Maria Vianney e a reconciliação dos pecadores.',
          searchUrl:
            'https://www.youtube.com/results?search_query=cancao+nova+sao+joao+maria+vianney+confissao',
          suggestedQuery: 'cancao nova sao joao maria vianney confissao',
        },
      ],
    },
    generatedByAI: true,
  },

  batismo: {
    term: 'Santo Batismo e Regeneração Cristã',
    latinTerm: 'Sacramentum Baptismi',
    etymology: 'Do grego βαπτίζειν (baptízein, "mergulhar" na água).',
    summary:
      'O Santo Batismo é o fundamento de toda a vida cristã e a porta que abre o acesso aos outros sacramentos. Pelo Batismo somos libertados do pecado original, regenerados como filhos de Deus, configurados a Cristo e incorporados à Igreja.',
    relatedTerms: ['Graça Santificante', 'Crisma', 'Eucaristia', 'Santíssima Trindade'],
    bibleReferences: [
      {
        reference: 'João 3, 5; Mateus 28, 19; Atos 2, 38',
        book: 'Evangelho segundo São João / Mateus / Atos',
        testament: 'Novo Testamento',
        quote:
          '«Em verdade, em verdade te digo: quem não nascer da água e do Espírito não pode entrar no Reino de Deus.» (Jo 3, 5)',
        commentary: 'Necessidade do Batismo sacramental da água e do Espírito.',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-ioannem_lt.html#3',
      },
    ],
    catechismReferences: [
      {
        paragraphs: 'CIC § 1213 - 1284',
        part: 'Segunda Parte: A Celebração do Mistério Cristão',
        section: 'O Sacramento do Batismo',
        quote:
          '«Pelo Batismo somos libertados do pecado e regenerados como filhos de Deus, tornamo-nos membros de Cristo...»',
        explanation: 'Explica o rito essencial, o Batismo de crianças e o caráter indelével.',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p2s2cap1_1210-1419_po.html',
      },
    ],
    vaticanArchiveReferences: [
      {
        title: 'Instrução Pastoralis Actio sobre o Batismo das Crianças',
        documentType: 'Instrução Doutrinária',
        authorOrPope: 'Congregação para a Doutrina da Fé / São João Paulo II',
        year: '1980',
        sectionOrCanon: 'n. 1 - 33',
        excerpt: 'Fundamenta a praxe bimilenar da Igreja de batizar recém-nascidos na fé dos pais.',
        externalUrl:
          'https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_con_cfaith_doc_19801020_pastoralis_actio_po.html',
      },
    ],
    bookReferences: [
      {
        title: 'Suma Teológica — Parte III, Questões 66 a 71',
        author: 'São Tomás de Aquino',
        era: 'Escolástica (Séc. XIII)',
        whereToFind: 'Tertia Pars (IIIª), q. 66 a 71 (Tratado do Batismo)',
        relevance: 'Análise escolástica completa da matéria e forma trinitária do Batismo.',
        searchUrl: 'https://www.corpusthomisticum.org/sth4066.html',
      },
    ],
    mediaSection: {
      hashtags: [
        '#SantoBatismo',
        '#SacramentoDoBatismo',
        '#FilhosDeDeus',
        '#IniciacaoCrista',
        '#IgrejaCatolica',
        '#NovoNascimento',
      ],
      podcasts: [
        {
          title: 'Por Que Batizar as Crianças? Defesa Bíblica e Tradicional',
          showOrHost: 'Padre Paulo Ricardo / Parresía',
          description:
            'A teologia do pecado original e a herança da salvação que os pais transmitem aos filhos.',
          spotifySearchUrl:
            'https://open.spotify.com/search/padre%20paulo%20ricardo%20batismo%20de%20criancas/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=padre+paulo+ricardo+batismo',
        },
      ],
      youtubeVideos: [
        {
          title: 'O Sacramento do Batismo: Rito, Símbolos e Efeitos na Alma',
          channelOrType: 'Padre Paulo Ricardo / Catequese',
          description:
            'A água, a unção com o crisma, a vela acesa e a veste branca explicadas passo a passo.',
          searchUrl:
            'https://www.youtube.com/results?search_query=padre+paulo+ricardo+explicacao+sacramento+do+batismo',
          suggestedQuery: 'padre paulo ricardo explicacao sacramento do batismo',
        },
      ],
    },
    generatedByAI: true,
  },

  oracao: {
    term: 'Oração Cristã, Contemplação e Lectio Divina',
    latinTerm: 'Oratio Christiana / Lectio Divina / Contemplatio',
    etymology: 'Do latim oratio ("elevação da alma a Deus").',
    summary:
      'A oração é a relação viva e pessoal dos filhos de Deus com o Pai, o Filho e o Espírito Santo. Expressa-se como oração vocal, meditação (Lectio Divina da Sagrada Escritura e o Santo Rosário) e contemplação, tendo no Pai-Nosso a oração dominical perfeita.',
    relatedTerms: ['Santo Rosário', 'Mariologia', 'Eucaristia', 'Graça Santificante'],
    bibleReferences: [
      {
        reference: 'Mateus 6, 5-13; 1 Tessalonicenses 5, 17',
        book: 'Evangelho segundo São Mateus / 1 Tessalonicenses',
        testament: 'Novo Testamento',
        quote:
          '«Portanto, vós orareis assim: Pai nosso que estás nos céus, santificado seja o teu nome...» (Mt 6, 9)',
        commentary: 'O Pai-Nosso como compêndio de todo o Evangelho.',
        externalUrl:
          'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-matthaeum_lt.html#6',
      },
    ],
    catechismReferences: [
      {
        paragraphs: 'CIC § 2558 - 2865',
        part: 'Quarta Parte: A Oração Cristã',
        section: 'A Oração na Vida Cristã e as Sete Petições do Pai-Nosso',
        quote:
          '«A oração é a elevação da alma a Deus ou o pedido a Deus dos bens convenientes.» (CIC § 2559)',
        explanation: 'A Quarta Parte inteira do Catecismo dedicada à vida de oração e às expressões contemplativas.',
        externalUrl:
          'https://www.vatican.va/archive/cathechism_po/index_new/p4s1_2558-2758_po.html',
      },
    ],
    vaticanArchiveReferences: [
      {
        title: 'Carta Apostólica Rosarium Virginis Mariae',
        documentType: 'Carta Apostólica',
        authorOrPope: 'Papa São João Paulo II',
        year: '2002',
        sectionOrCanon: 'n. 1 - 43',
        excerpt: 'O Santo Rosário como oração contemplativa cristocêntrica na escola de Maria.',
        externalUrl:
          'https://www.vatican.va/content/john-paul-ii/pt/apost_letters/2002/documents/hf_jp-ii_apl_20021016_rosarium-virginis-mariae.html',
      },
    ],
    bookReferences: [
      {
        title: 'Castelo Interior (As Moradas)',
        author: 'Santa Teresa de Ávila',
        era: 'Mística Carmelitana (Séc. XVI)',
        whereToFind: 'Primeiras às Sétimas Moradas',
        relevance: 'Tratado clássico dos graus de oração mental e contemplativa.',
        searchUrl:
          'https://www.google.com/search?q=Castelo+Interior+Santa+Teresa+de+Avila',
      },
    ],
    mediaSection: {
      hashtags: [
        '#OracaoCatolica',
        '#LectioDivina',
        '#SantoRosario',
        '#VidaDeOracao',
        '#Contemplacao',
        '#SantaTeresaDeAvila',
        '#PaiNosso',
      ],
      podcasts: [
        {
          title: 'Como Fazer a Lectio Divina (Leitura Orante da Bíblia)',
          showOrHost: 'Padre Paulo Ricardo / Podcast Espiritualidade',
          description:
            'Os quatro degraus de Guigo o Cartuxo: Leitura, Meditação, Oração e Contemplação.',
          spotifySearchUrl:
            'https://open.spotify.com/search/lectio%20divina%20leitura%20orante/podcasts',
          appleSearchUrl:
            'https://podcasts.apple.com/search?term=lectio+divina+catolica',
        },
      ],
      youtubeVideos: [
        {
          title: 'Os Graus da Oração Mental: Da Vocal à Contemplação',
          channelOrType: 'Padre Paulo Ricardo & Santa Teresa',
          description:
            'Aula sobre o combate da oração, as distrações e a união íntima com Deus.',
          searchUrl:
            'https://www.youtube.com/results?search_query=padre+paulo+ricardo+graus+da+oracao+mental',
          suggestedQuery: 'padre paulo ricardo graus da oracao mental',
        },
        {
          title: 'Terço da Misericórdia e Lectio Divina ao Vivo',
          channelOrType: 'Frei Gilson / Canção Nova',
          description:
            'Momentos de oração meditada da Palavra de Deus.',
          searchUrl:
            'https://www.youtube.com/results?search_query=frei+gilson+terco+da+misericordia+ao+vivo',
          suggestedQuery: 'frei gilson terco da misericordia ao vivo',
        },
      ],
    },
    generatedByAI: true,
  },
};

export const QUICK_TOPICS = [
  { id: 'eucaristia', label: 'Eucaristia & Transubstanciação', category: 'Dogmática & Sacramentos' },
  { id: 'graca', label: 'Graça Santificante', category: 'Teologia da Graça' },
  { id: 'trindade', label: 'Santíssima Trindade', category: 'Mistério Central' },
  { id: 'maria', label: 'Mariologia & Dogmas Marianos', category: 'Mariologia' },
  { id: 'purgatorio', label: 'Purgatório & Indulgências', category: 'Escatologia' },
  { id: 'confissao', label: 'Sacramento da Confissão', category: 'Sacramentos de Cura' },
  { id: 'batismo', label: 'Santo Batismo', category: 'Iniciação Cristã' },
  { id: 'oracao', label: 'Oração & Lectio Divina', category: 'Vida Espiritual' },
];
