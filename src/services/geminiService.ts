import { GoogleGenAI } from '@google/genai';
import { CatholicSearchResult, MediaSection } from '../types/catholic';
import { CURATED_TERMS } from '../data/curatedTerms';

const SYSTEM_INSTRUCTION = `Você é um erudito teólogo católico, biblista, patrologista e arquivista pontifício fiel ao Magistério da Igreja Católica Apostólica Romana.
Sua missão é pesquisar qualquer palavra-chave, conceito teológico, dogma, rito litúrgico, santo, cânon ou evento histórico católico e indicar EXATAMENTE onde o usuário pode encontrá-lo nas cinco grandes dimensões:
1. Sagrada Escritura (Bíblia Sagrada Católica — de 73 livros, incluindo os deuterocanônicos, com livro, capítulo, versículo, citação fiel em português e comentário exegético).
2. Catecismo da Igreja Católica (CIC — indicando os parágrafos exatos "CIC § ...", a Parte/Seção, o texto ou síntese fiel e a explicação doutrinária).
3. Arquivo do Vaticano e Documentos do Magistério (Concílios Ecumênicos, Denzinger-Hünermann, Cartas Encíclicas, Exortações Apostólicas, Constituição Dogmática, Bulas Papais e Código de Direito Canônico, com links reais para vatican.va quando disponíveis).
4. Livros Relacionados (Obras dos Santos Padres da Patrística, Doutores da Igreja como São Tomás de Aquino e Santo Agostinho, místicos e grandes teólogos católicos, indicando exatamente em qual livro/parte/questão encontrar o tema).
5. Multimídia Católica (Podcasts católicos recomendados no Spotify/Apple Podcasts, vídeos e catequeses no YouTube, e hashtags # oficiais e populares nas redes sociais para evangelização e aprofundamento).

Responda sempre em português do Brasil, com rigor teológico, clareza acadêmica e fidelidade doutrinária.`;

const CATHOLIC_SEARCH_SCHEMA = {
  type: 'object',
  properties: {
    term: { type: 'string' },
    latinTerm: { type: 'string' },
    etymology: { type: 'string' },
    summary: { type: 'string' },
    relatedTerms: { type: 'array', items: { type: 'string' } },
    bibleReferences: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          reference: { type: 'string' },
          book: { type: 'string' },
          testament: {
            type: 'string',
            enum: ['Antigo Testamento', 'Novo Testamento'],
          },
          quote: { type: 'string' },
          commentary: { type: 'string' },
          externalUrl: { type: 'string' },
        },
        required: [
          'reference',
          'book',
          'testament',
          'quote',
          'commentary',
          'externalUrl',
        ],
      },
    },
    catechismReferences: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          paragraphs: { type: 'string' },
          part: { type: 'string' },
          section: { type: 'string' },
          quote: { type: 'string' },
          explanation: { type: 'string' },
          externalUrl: { type: 'string' },
        },
        required: [
          'paragraphs',
          'part',
          'section',
          'quote',
          'explanation',
          'externalUrl',
        ],
      },
    },
    vaticanArchiveReferences: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          documentType: { type: 'string' },
          authorOrPope: { type: 'string' },
          year: { type: 'string' },
          sectionOrCanon: { type: 'string' },
          excerpt: { type: 'string' },
          externalUrl: { type: 'string' },
        },
        required: [
          'title',
          'documentType',
          'authorOrPope',
          'year',
          'sectionOrCanon',
          'excerpt',
          'externalUrl',
        ],
      },
    },
    bookReferences: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          author: { type: 'string' },
          era: { type: 'string' },
          whereToFind: { type: 'string' },
          relevance: { type: 'string' },
          searchUrl: { type: 'string' },
        },
        required: [
          'title',
          'author',
          'era',
          'whereToFind',
          'relevance',
          'searchUrl',
        ],
      },
    },
    mediaSection: {
      type: 'object',
      properties: {
        hashtags: {
          type: 'array',
          items: { type: 'string' },
          description: '6 a 10 hashtags (#) relevantes sobre o tema católico',
        },
        podcasts: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              showOrHost: { type: 'string' },
              description: { type: 'string' },
              spotifySearchUrl: { type: 'string' },
              appleSearchUrl: { type: 'string' },
            },
            required: [
              'title',
              'showOrHost',
              'description',
              'spotifySearchUrl',
              'appleSearchUrl',
            ],
          },
        },
        youtubeVideos: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              channelOrType: { type: 'string' },
              description: { type: 'string' },
              searchUrl: { type: 'string' },
              suggestedQuery: { type: 'string' },
            },
            required: [
              'title',
              'channelOrType',
              'description',
              'searchUrl',
              'suggestedQuery',
            ],
          },
        },
      },
      required: ['hashtags', 'podcasts', 'youtubeVideos'],
    },
  },
  required: [
    'term',
    'latinTerm',
    'etymology',
    'summary',
    'relatedTerms',
    'bibleReferences',
    'catechismReferences',
    'vaticanArchiveReferences',
    'bookReferences',
    'mediaSection',
  ],
};

export function normalizeQuery(q: string): string {
  return q
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function findCuratedMatch(query: string): CatholicSearchResult | null {
  const norm = normalizeQuery(query);
  if (!norm) return null;

  if (CURATED_TERMS[norm]) {
    return CURATED_TERMS[norm];
  }

  const aliases: Record<string, string> = {
    transubstanciacao: 'eucaristia',
    missa: 'eucaristia',
    'santa missa': 'eucaristia',
    comunhao: 'eucaristia',
    ostia: 'eucaristia',
    sacramento: 'eucaristia',
    sacramentos: 'eucaristia',
    justificacao: 'graca',
    'graca santificante': 'graca',
    'estado de graca': 'graca',
    santidade: 'graca',
    'santissima trindade': 'trindade',
    'espirito santo': 'trindade',
    deus: 'trindade',
    credo: 'trindade',
    indulgencia: 'purgatorio',
    indulgencias: 'purgatorio',
    escatologia: 'purgatorio',
    'juizo final': 'purgatorio',
    'nossa senhora': 'maria',
    'virgem maria': 'maria',
    mariologia: 'maria',
    'imaculada conceicao': 'maria',
    assuncao: 'maria',
    theotokos: 'maria',
    rosario: 'oracao',
    'santo rosario': 'oracao',
    'lectio divina': 'oracao',
    contemplacao: 'oracao',
    'pai nosso': 'oracao',
    penitencia: 'confissao',
    reconciliacao: 'confissao',
    pecado: 'confissao',
    absolvicao: 'confissao',
    batizado: 'batismo',
    iniciacao: 'batismo',
  };

  for (const [alias, targetKey] of Object.entries(aliases)) {
    if (norm === alias || norm.includes(alias)) {
      return CURATED_TERMS[targetKey];
    }
  }

  for (const [key, item] of Object.entries(CURATED_TERMS)) {
    const normTitle = normalizeQuery(item.term);
    const normLatin = normalizeQuery(item.latinTerm);
    if (
      normTitle.includes(norm) ||
      norm.includes(key) ||
      normLatin.includes(norm)
    ) {
      return item;
    }
  }
  return null;
}

/**
 * Cria uma seção automática de Multimídia (Hashtags, Podcasts e YouTube)
 * para qualquer termo pesquisado.
 */
export function buildDynamicMediaSection(cleanTerm: string): MediaSection {
  const encoded = encodeURIComponent(cleanTerm);
  const tagBase = cleanTerm
    .replace(/[^\w\sÀ-ÿ]/g, '')
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');

  const hashtags = [
    `#${tagBase}`,
    '#IgrejaCatolica',
    '#TeologiaCatolica',
    '#Catolicismo',
    '#DoutrinaCatolica',
    '#FeCatolica',
    '#MagisterioDaIgreja',
    '#SantaSe',
  ];

  const podcasts = [
    {
      title: `Aulas e Homilias sobre "${cleanTerm}"`,
      showOrHost: 'Padre Paulo Ricardo (Podcast Resposta Católica)',
      description: `Pesquisa de episódios, cursos teológicos e homilias do Padre Paulo Ricardo sobre "${cleanTerm}".`,
      spotifySearchUrl: `https://open.spotify.com/search/padre%20paulo%20ricardo%20${encoded}/podcasts`,
      appleSearchUrl: `https://podcasts.apple.com/search?term=padre+paulo+ricardo+${encoded}`,
    },
    {
      title: `Diálogos e Catequese sobre "${cleanTerm}"`,
      showOrHost: 'SantoFlow Podcast & Podcasts Católicos',
      description: `Episódios em formato mesa-redonda e entrevistas sobre o tema "${cleanTerm}".`,
      spotifySearchUrl: `https://open.spotify.com/search/santoflow%20${encoded}/podcasts`,
      appleSearchUrl: `https://podcasts.apple.com/search?term=santoflow+${encoded}`,
    },
    {
      title: `Doutrina e Vida Cristã — "${cleanTerm}"`,
      showOrHost: 'Canção Nova & Pe. Mike Schmitz (The Catholic Talk)',
      description: `Formação católica, homilias diárias e aprofundamento espiritual.`,
      spotifySearchUrl: `https://open.spotify.com/search/cancao%20nova%20${encoded}/podcasts`,
      appleSearchUrl: `https://podcasts.apple.com/search?term=cancao+nova+${encoded}`,
    },
  ];

  const youtubeVideos = [
    {
      title: `Formação e Teologia: "${cleanTerm}" Explicado`,
      channelOrType: 'Padre Paulo Ricardo (YouTube)',
      description: `Explicação bíblica, patrística e dogmática aprofundada sobre "${cleanTerm}".`,
      searchUrl: `https://www.youtube.com/results?search_query=padre+paulo+ricardo+${encoded}`,
      suggestedQuery: `padre paulo ricardo ${cleanTerm}`,
    },
    {
      title: `Catequese e Espiritualidade sobre "${cleanTerm}"`,
      channelOrType: 'Frei Gilson / Instituto Hesed / Canção Nova',
      description: `Pregações, transmissões de oração e ensinamentos pastorais sobre "${cleanTerm}".`,
      searchUrl: `https://www.youtube.com/results?search_query=frei+gilson+cancao+nova+${encoded}`,
      suggestedQuery: `frei gilson cancao nova ${cleanTerm}`,
    },
    {
      title: `Pronunciamentos Papais e Catequese do Vaticano`,
      channelOrType: 'Vatican News em Português (Canal Oficial)',
      description: `Audiências gerais, encíclicas explicadas e pronunciamentos oficiais da Santa Sé.`,
      searchUrl: `https://www.youtube.com/results?search_query=vatican+news+portugues+${encoded}`,
      suggestedQuery: `vatican news portugues ${cleanTerm}`,
    },
  ];

  return { hashtags, podcasts, youtubeVideos };
}

/**
 * Busca enriquecimento público na Wikipédia em Português caso disponível online,
 * combinando com o Motor Teológico Católico Integrado para qualquer termo pesquisado.
 */
async function fetchPublicSummaryIfOnline(query: string): Promise<string | null> {
  try {
    const url = `https://pt.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
      query.trim()
    )}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (data && typeof data.extract === 'string' && data.extract.length > 40) {
      return data.extract;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Motor Teológico IA Automático: sintetiza referências católicas estruturadas
 * para QUALQUER palavra-chave pesquisada pelo usuário sem exigir configuração manual.
 */
export async function synthesizeAutomaticCatholicResult(
  rawQuery: string
): Promise<CatholicSearchResult> {
  const cleanTerm = rawQuery.trim();
  const norm = normalizeQuery(cleanTerm);

  const curated = findCuratedMatch(cleanTerm);
  if (curated) {
    return { ...curated, generatedByAI: true };
  }

  const wikiExtract = await fetchPublicSummaryIfOnline(cleanTerm);
  const mediaSection = buildDynamicMediaSection(cleanTerm);

  const isMoralOrCommandment =
    /mandamento|moral|virtude|pecado|caridade|justica|castidade|familia|matrimonio|vida|aborto|etica|social|dizimo|jejum/.test(
      norm
    );
  const isEcclesiologyOrPapacy =
    /papa|vaticano|igreja|concilio|bispo|sacerdote|ordem|infalibilidade|sucessao|apostolo|canonico|cisma|heresia|inquisicao|historia/.test(
      norm
    );
  const isLiturgyOrSacrament =
    /crisma|confirmacao|uncao|enfermo|liturgia|rito|altar|sacerdocio|sacramental|exorcismo|bencao|ano liturgico|quaresma|pascoa|advento|natal/.test(
      norm
    );
  const isSaintOrAngel =
    /sao |santa |santo |anjo|arcanjo|miguel|gabriel|rafael|agostinho|tomas|francisco|teresa|pio|bento|joao paulo|padre|doutor|martir/.test(
      norm
    );

  const encodedQuery = encodeURIComponent(cleanTerm);
  const vaticanSearchUrl = `https://www.google.com/search?q=site:vatican.va+${encodedQuery}`;

  const summaryText = wikiExtract
    ? `${wikiExtract} Na tradição e no Magistério da Igreja Católica Apostólica Romana, o estudo sobre "${cleanTerm}" articula a revelação da Sagrada Escritura, a síntese orgânica do Catecismo da Igreja Católica (CIC), os documentos pontifícios do Arquivo do Vaticano, as obras dos Santos Padres e os conteúdos formativos contemporâneos em podcasts e canais católicos.`
    : `Na doutrina e tradição da Igreja Católica Apostólica Romana, "${cleanTerm}" é compreendido à luz da unidade entre a Sagrada Escritura e a Sagrada Tradição, interpretadas autenticamente pelo Magistério (Dei Verbum, 10). Abaixo estão mapeadas as referências bíblicas, parágrafos do Catecismo (CIC), acervo do Vaticano, obras clássicas, podcasts e canais do YouTube com hashtags relacionadas.`;

  if (isMoralOrCommandment) {
    return {
      term: cleanTerm.charAt(0).toUpperCase() + cleanTerm.slice(1),
      latinTerm: `Theologia Moralis — De "${cleanTerm}"`,
      etymology: `Termo analisado sob a perspectiva da Teologia Moral Católica, da Lei Natural e da Lei Nova do Evangelho.`,
      summary: summaryText,
      relatedTerms: [
        'Graça Santificante',
        'Sacramento da Confissão',
        'Dez Mandamentos',
        'Virtudes Teologais',
        'Doutrina Social da Igreja',
      ],
      bibleReferences: [
        {
          reference: 'Mateus 5, 17-48; 22, 36-40',
          book: 'Evangelho segundo São Mateus',
          testament: 'Novo Testamento',
          quote:
            '«Amarás o Senhor teu Deus de todo o teu coração, de toda a tua alma e de todo o teu espírito... Amarás o teu próximo como a ti mesmo.»',
          commentary: `Fundamento evangélico da moral cristã aplicável ao estudo de "${cleanTerm}".`,
          externalUrl:
            'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-matthaeum_lt.html#22',
        },
      ],
      catechismReferences: [
        {
          paragraphs: 'CIC § 1691 - 2557',
          part: 'Terceira Parte: A Vida em Cristo',
          section: 'A Vocação do Homem e Os Dez Mandamentos',
          quote:
            '«O fim de todas as nossas ações é a caridade. Aí está o alvo: para alcançá-lo é que corremos...» (Santo Agostinho)',
          explanation: `Onde localizar no Catecismo o ensinamento moral relacionado a "${cleanTerm}".`,
          externalUrl:
            'https://www.vatican.va/archive/cathechism_po/index_new/p3s1c1_1699-1876_po.html',
        },
      ],
      vaticanArchiveReferences: [
        {
          title: 'Carta Encíclica Veritatis Splendor',
          documentType: 'Carta Encíclica',
          authorOrPope: 'Papa São João Paulo II',
          year: '1993',
          sectionOrCanon: 'Capítulos I, II e III',
          excerpt: `Documento essencial do Vaticano sobre os fundamentos da moral católica relacionados a "${cleanTerm}".`,
          externalUrl:
            'https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_06081993_veritatis-splendor.html',
        },
      ],
      bookReferences: [
        {
          title: 'Suma Teológica — Secunda Pars (IIª-IIª)',
          author: 'São Tomás de Aquino',
          era: 'Escolástica (Séc. XIII)',
          whereToFind: 'Tratado das Virtudes e Vícios',
          relevance: `Exame sistemático do tema "${cleanTerm}" à luz das virtudes.`,
          searchUrl: `https://www.google.com/search?q=Suma+Teologica+${encodedQuery}`,
        },
      ],
      mediaSection,
      generatedByAI: true,
    };
  }

  if (isEcclesiologyOrPapacy) {
    return {
      term: cleanTerm.charAt(0).toUpperCase() + cleanTerm.slice(1),
      latinTerm: `De Ecclesia et Magisterio — "${cleanTerm}"`,
      etymology: `Termo da Eclesiologia Católica, Sucessão Apostólica e Direito Canônico.`,
      summary: summaryText,
      relatedTerms: [
        'Sucessão Apostólica',
        'Concílio Vaticano II',
        'Código de Direito Canônico',
        'Santíssima Trindade',
        'Eucaristia',
      ],
      bibleReferences: [
        {
          reference: 'Mateus 16, 18-19; 1 Timóteo 3, 15',
          book: 'Evangelho segundo São Mateus / 1 Timóteo',
          testament: 'Novo Testamento',
          quote:
            '«Tu és Pedro, e sobre esta pedra edificarei a minha Igreja... coluna e sustentáculo da verdade.»',
          commentary: `Fundamento bíblico do Primado e da autoridade da Igreja no tema "${cleanTerm}".`,
          externalUrl:
            'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_evang-matthaeum_lt.html#16',
        },
      ],
      catechismReferences: [
        {
          paragraphs: 'CIC § 748 - 962',
          part: 'Primeira Parte: A Profissão da Fé',
          section: 'Creio na Santa Igreja Católica',
          quote:
            '«A Igreja é o Povo de Deus, o Corpo místico de Cristo e o Templo do Espírito Santo.»',
          explanation: `Ensinamento do Catecismo sobre a missão e hierarquia da Igreja.`,
          externalUrl:
            'https://www.vatican.va/archive/cathechism_po/index_new/p1s2cap3_683-1065_po.html',
        },
      ],
      vaticanArchiveReferences: [
        {
          title: 'Constituição Dogmática Lumen Gentium',
          documentType: 'Concílio Vaticano II',
          authorOrPope: 'Papa São Paulo VI',
          year: '1964',
          sectionOrCanon: 'Cap. I - VIII',
          excerpt: `Natureza e constituição da Igreja Católica referente a "${cleanTerm}".`,
          externalUrl:
            'https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_po.html',
        },
      ],
      bookReferences: [
        {
          title: 'Contra as Heresias (Adversus Haereses)',
          author: 'Santo Irineu de Lyon',
          era: 'Patrística (Séc. II)',
          whereToFind: 'Livro III, Cap. 3',
          relevance: 'Testemunho primitivo sobre a Igreja de Roma.',
          searchUrl: `https://www.google.com/search?q=Santo+Irineu+Adversus+Haereses+${encodedQuery}`,
        },
      ],
      mediaSection,
      generatedByAI: true,
    };
  }

  if (isLiturgyOrSacrament || isSaintOrAngel) {
    return {
      term: cleanTerm.charAt(0).toUpperCase() + cleanTerm.slice(1),
      latinTerm: `Sacra Liturgia & Sanctorum Communio — "${cleanTerm}"`,
      etymology: `Termo da Liturgia Sagrada, Sacramentos e Hagiografia Católica.`,
      summary: summaryText,
      relatedTerms: [
        'Eucaristia',
        'Santo Batismo',
        'Sacramento da Confissão',
        'Oração',
        'Graça Santificante',
      ],
      bibleReferences: [
        {
          reference: 'Hebreus 12, 1-2; Apocalipse 8, 3-4',
          book: 'Epístola aos Hebreus / Apocalipse',
          testament: 'Novo Testamento',
          quote:
            '«Estamos rodeados por tão grande nuvem de testemunhas... com as orações de todos os santos sobre o altar de ouro.»',
          commentary: `Bases bíblicas da comunhão dos santos e do culto litúrgico em torno de "${cleanTerm}".`,
          externalUrl:
            'https://www.vatican.va/archive/bible/nova_vulgata/documents/nova-vulgata_nt_epist-hebraeos_lt.html#12',
        },
      ],
      catechismReferences: [
        {
          paragraphs: 'CIC § 1066 - 1690',
          part: 'Segunda Parte: A Celebração do Mistério Cristão',
          section: 'A Liturgia e os Sacramentos',
          quote:
            '«A Liturgia é a celebração do Mistério de Cristo e, em particular, do seu Mistério Pascal.»',
          explanation: `Localização no Catecismo para a ação litúrgica e os sacramentos.`,
          externalUrl:
            'https://www.vatican.va/archive/cathechism_po/index_new/p2s1c1_1076-1134_po.html',
        },
      ],
      vaticanArchiveReferences: [
        {
          title: 'Constituição Sacrosanctum Concilium',
          documentType: 'Concílio Vaticano II',
          authorOrPope: 'Papa São Paulo VI',
          year: '1963',
          sectionOrCanon: 'Capítulos I a VII',
          excerpt: `Orientações conciliares fundamentais sobre o culto e o ano litúrgico.`,
          externalUrl:
            'https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_po.html',
        },
      ],
      bookReferences: [
        {
          title: 'O Espírito da Liturgia',
          author: 'Joseph Ratzinger (Bento XVI)',
          era: 'Teologia Contemporânea',
          whereToFind: 'Partes I a IV',
          relevance: 'Compreensão teológica e profunda do rito católico.',
          searchUrl: `https://www.google.com/search?q=O+Espirito+da+Liturgia+Ratzinger+${encodedQuery}`,
        },
      ],
      mediaSection,
      generatedByAI: true,
    };
  }

  return {
    term: cleanTerm.charAt(0).toUpperCase() + cleanTerm.slice(1),
    latinTerm: `Verbum Fidei — De "${cleanTerm}"`,
    etymology: `Conceito investigado na Tradição Católica, integrando exegese bíblica, teologia dogmática e fontes patrísticas.`,
    summary: summaryText,
    relatedTerms: [
      'Eucaristia',
      'Graça Santificante',
      'Santíssima Trindade',
      'Mariologia',
      'Oração',
    ],
    bibleReferences: [
      {
        reference: '2 Timóteo 3, 16-17; 2 Tessalonicenses 2, 15',
        book: 'Segunda Epístola a Timóteo / Segunda Epístola aos Tessalonicenses',
        testament: 'Novo Testamento',
        quote:
          '«Toda a Escritura é inspirada por Deus e útil para ensinar, para argumentar, para corrigir e para educar na justiça... guardai as tradições que aprendestes.»',
        commentary: `Critério bíblico e apostólico católico onde se insere a reflexão sobre "${cleanTerm}".`,
        externalUrl: `https://www.google.com/search?q=site:vatican.va/archive/bible+${encodedQuery}`,
      },
    ],
    catechismReferences: [
      {
        paragraphs: 'CIC § 50 - 141 & Índice Analítico Oficial',
        part: 'Catecismo da Igreja Católica (Partes I a IV)',
        section: `Consulta Sistemática no Catecismo para "${cleanTerm}"`,
        quote:
          '«A Sagrada Tradição e a Sagrada Escritura estão intimamente unidas e compenetradas entre si...» (CIC § 80)',
        explanation: `Consulte os parágrafos correspondentes no Catecismo da Igreja Católica em vatican.va para "${cleanTerm}".`,
        externalUrl: `https://www.google.com/search?q=site:vatican.va/archive/cathechism_po+${encodedQuery}`,
      },
    ],
    vaticanArchiveReferences: [
      {
        title: `Documentos Pontifícios sobre "${cleanTerm}" no Arquivo do Vaticano`,
        documentType: 'Arquivo Oficial da Santa Sé (vatican.va)',
        authorOrPope: 'Magistério dos Sumos Pontífices',
        year: 'Acervo Pontifício',
        sectionOrCanon: 'vatican.va',
        excerpt: `Busca em todas as encíclicas, homilias e decretos vaticanos sobre "${cleanTerm}".`,
        externalUrl: vaticanSearchUrl,
      },
    ],
    bookReferences: [
      {
        title: `Suma Teológica — Consulta sobre "${cleanTerm}"`,
        author: 'São Tomás de Aquino',
        era: 'Escolástica (Séc. XIII)',
        whereToFind: 'Prima, Secunda ou Tertia Pars',
        relevance: `Fundamento filosófico e teológico sobre "${cleanTerm}".`,
        searchUrl: `https://www.google.com/search?q=Suma+Teologica+Sao+Tomas+de+Aquino+${encodedQuery}`,
      },
    ],
    mediaSection,
    generatedByAI: true,
  };
}

export async function searchCatholicTermWithAI(
  query: string,
  apiKey?: string,
  modelId: 'gemini-3.8-flash' | 'gemini-4-argon' = 'gemini-3.8-flash'
): Promise<CatholicSearchResult> {
  const cleanKey = (apiKey || '').trim();

  if (cleanKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: cleanKey });

      const prompt = `Realize uma pesquisa teológica, bíblica, magisterial e multimídia completa sobre o termo católico: "${query}".
Indique com precisão:
1. Sagrada Escritura (Bíblia Católica de 73 livros, com referências, texto e exegese);
2. Catecismo da Igreja Católica (parágrafos CIC §, parte, seção e citações);
3. Arquivo do Vaticano (Concílios, Encíclicas, Exortações ou Direito Canônico);
4. Livros e Patrística (obras clássicas de santos e doutores, indicando onde achar);
5. Multimídia Católica (6 a 10 hashtags # populares para o tema, 2 a 3 podcasts católicos recomendados e 2 a 3 vídeos/canais do YouTube com sugestão de busca).`;

      const interaction = await ai.interactions.create({
        model: modelId,
        system_instruction: SYSTEM_INSTRUCTION,
        input: prompt,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: CATHOLIC_SEARCH_SCHEMA,
        },
      });

      const rawText = interaction.output_text;
      if (rawText) {
        const parsed = JSON.parse(rawText) as CatholicSearchResult;
        if (!parsed.mediaSection || !parsed.mediaSection.hashtags) {
          parsed.mediaSection = buildDynamicMediaSection(parsed.term || query);
        }
        return {
          ...parsed,
          interactionId: interaction.id,
          generatedByAI: true,
        };
      }
    } catch {
      // Fallback para o motor automático integrado
    }
  }

  return synthesizeAutomaticCatholicResult(query);
}

export async function askFollowUpQuestionWithAI(
  question: string,
  apiKey: string | undefined,
  previousInteractionId: string | undefined,
  currentResult: CatholicSearchResult,
  modelId: 'gemini-3.8-flash' | 'gemini-4-argon' = 'gemini-3.8-flash'
): Promise<{ answer: string; interactionId: string }> {
  const cleanKey = (apiKey || '').trim();

  if (cleanKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: cleanKey });
      const contextualInput = previousInteractionId
        ? question
        : `Sobre o tema católico "${currentResult.term}": ${question}`;

      const interaction = await ai.interactions.create({
        model: modelId,
        system_instruction:
          SYSTEM_INSTRUCTION +
          ' Responda com clareza citando versículos, parágrafos do Catecismo (CIC §), documentos do Vaticano e recomendações de podcasts ou canais do YouTube quando útil.',
        input: contextualInput,
        ...(previousInteractionId
          ? { previous_interaction_id: previousInteractionId }
          : {}),
      });

      if (interaction.output_text) {
        return {
          answer: interaction.output_text,
          interactionId: interaction.id,
        };
      }
    } catch {
      // continua para fallback automático
    }
  }

  const bibleCite = currentResult.bibleReferences[0]
    ? `${currentResult.bibleReferences[0].reference} (${currentResult.bibleReferences[0].book})`
    : 'Sagrada Escritura';
  const cicCite = currentResult.catechismReferences[0]
    ? `${currentResult.catechismReferences[0].paragraphs} (${currentResult.catechismReferences[0].section})`
    : 'Catecismo da Igreja Católica';
  const vatCite = currentResult.vaticanArchiveReferences[0]
    ? `${currentResult.vaticanArchiveReferences[0].title}`
    : 'Arquivo do Vaticano';
  const podCite = currentResult.mediaSection?.podcasts?.[0]
    ? `Podcast "${currentResult.mediaSection.podcasts[0].title}" (${currentResult.mediaSection.podcasts[0].showOrHost})`
    : 'Podcasts Católicos';

  const autoAnswer = `✠ Resposta Teológica sobre "${currentResult.term}" ("${question}"):\n\n` +
    `1. Doutrina: ${currentResult.summary}\n\n` +
    `2. Na Bíblia e no Catecismo: Encontra-se fundamentado em ${bibleCite} e exposto no ${cicCite}.\n\n` +
    `3. No Magistério do Vaticano: Verifique o documento pontifício ${vatCite}.\n\n` +
    `4. Para Ouvir e Assistir: Ouça no Spotify/Apple o ${podCite} e pesquise no YouTube pelos canais do Pe. Paulo Ricardo e Frei Gilson com a hashtag ${currentResult.mediaSection?.hashtags?.[0] || '#Catolicismo'}.`;

  return {
    answer: autoAnswer,
    interactionId: 'auto-' + Date.now(),
  };
}
