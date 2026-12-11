import React, { useState, useRef, useEffect } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  BookOpen,
  Headphones,
  Compass,
  Trash2,
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { SourceCategory } from '../types/catholic';
import { CURATED_TERMS } from '../data/curatedTerms';
import { normalizeQuery } from '../services/geminiService';

export interface ChatAction {
  label: string;
  query: string;
  category?: SourceCategory;
  kind?: 'topic' | 'media';
}

interface AgentMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  actions?: ChatAction[];
}

interface CatholicChatbotAgentProps {
  apiKey?: string;
  selectedModel: 'gemini-3.8-flash' | 'gemini-4-argon';
  currentTerm: string;
  onSelectTopic: (query: string, category?: SourceCategory) => void;
}

const STARTER_PROMPTS = [
  'Onde a Bíblia fala sobre o Purgatório?',
  'Quais são os 4 dogmas de Nossa Senhora?',
  'Quero podcasts sobre a Eucaristia',
  'Como fazer uma boa Confissão?',
];

const TOPIC_INTENTS: Array<{
  key: string;
  keywords: string[];
  query: string;
  title: string;
  replyIntro: string;
  highlights: string;
}> = [
  {
    key: 'eucaristia',
    keywords: [
      'eucaristia',
      'transubstanciacao',
      'hostia',
      'missa',
      'comunhao',
      'presenca real',
      'corpo de cristo',
      'pao da vida',
      'sacrario',
      'adoracao',
    ],
    query: 'Eucaristia e Transubstanciação',
    title: 'Eucaristia e Transubstanciação',
    replyIntro:
      'Localizei o tópico ideal para você: **Eucaristia e Transubstanciação**.',
    highlights:
      '• Bíblia: João 6, 51-56; Lucas 22, 19-20; 1 Cor 11, 23-29\n• Catecismo: CIC § 1322-1327 e § 1373-1381\n• Vaticano: Concílio de Trento (Sessão XIII) e Ecclesia de Eucharistia\n• Livros: Suma Teológica (IIIª, q. 75) de São Tomás de Aquino',
  },
  {
    key: 'purgatorio',
    keywords: [
      'purgatorio',
      'mortos',
      'defuntos',
      'falecidos',
      'indulgencia',
      'indulgencias',
      'almas',
      'sufragio',
      'fogo purificador',
    ],
    query: 'Purgatório e Comunhão dos Santos',
    title: 'Purgatório e Comunhão dos Santos',
    replyIntro:
      'Encontrei exatamente o que você procura em **Purgatório e Comunhão dos Santos**.',
    highlights:
      '• Bíblia: 2 Macabeus 12, 42-46 e 1 Coríntios 3, 11-15\n• Catecismo: CIC § 1030-1032 (Purgatório) e § 1471-1479 (Indulgências)\n• Vaticano: Encíclica Spe Salvi (Bento XVI, n. 45-48)\n• Livros: Tratado do Purgatório (Santa Catarina de Gênova)',
  },
  {
    key: 'maria',
    keywords: [
      'maria',
      'nossa senhora',
      'virgem',
      'dogma',
      'dogmas',
      'imaculada',
      'assuncao',
      'theotokos',
      'mae de deus',
      'mariologia',
      'consagracao',
    ],
    query: 'Mariologia e Dogmas Marianos',
    title: 'Mariologia e Dogmas Marianos',
    replyIntro:
      'Localizei o estudo completo sobre **Mariologia e os 4 Dogmas Marianos** (Maternidade Divina, Virgindade Perpétua, Imaculada Conceição e Assunção).',
    highlights:
      '• Bíblia: Lucas 1, 28.42-48; Gênesis 3, 15; Apocalipse 12, 1\n• Catecismo: CIC § 487-511 e § 963-975\n• Vaticano: Lumen Gentium (Cap. VIII), Ineffabilis Deus e Munificentissimus Deus\n• Livros: Tratado da Verdadeira Devoção (São Luís de Montfort)',
  },
  {
    key: 'confissao',
    keywords: [
      'confissao',
      'confessar',
      'penitencia',
      'reconciliacao',
      'pecado',
      'pecados',
      'perdao',
      'absolvicao',
      'exame de consciencia',
      'sigilo',
    ],
    query: 'Sacramento da Penitência e Reconciliação (Confissão)',
    title: 'Sacramento da Confissão',
    replyIntro:
      'Aqui está o guia completo sobre o **Sacramento da Penitência e Reconciliação (Confissão)**.',
    highlights:
      '• Bíblia: João 20, 21-23 e 2 Coríntios 5, 18-20\n• Catecismo: CIC § 1422-1498 (incluindo sigilo § 1467)\n• Vaticano: Código de Direito Canônico (Cân. 959-997)\n• Livros: Prática do Confessor (Santo Afonso de Ligório)',
  },
  {
    key: 'graca',
    keywords: [
      'graca',
      'justificacao',
      'santificante',
      'estado de graca',
      'salvacao',
      'merito',
      'santidade',
      'divinizacao',
    ],
    query: 'Graça Santificante e Justificação',
    title: 'Graça Santificante e Justificação',
    replyIntro:
      'Encontrei o tópico **Graça Santificante e Justificação** no acervo.',
    highlights:
      '• Bíblia: 2 Pedro 1, 3-4; Romanos 5, 1-5; João 15, 4-5\n• Catecismo: CIC § 1987-2005\n• Vaticano: Concílio de Trento (Sessão VI — Decreto sobre a Justificação)\n• Livros: Tratado da Graça (Santo Agostinho) e Suma Teológica (Iª-IIª, q. 109-114)',
  },
  {
    key: 'trindade',
    keywords: [
      'trindade',
      'pai filho espirito',
      'espirito santo',
      'credo',
      'niceia',
      'consubstancial',
      'tres pessoas',
    ],
    query: 'Santíssima Trindade',
    title: 'Santíssima Trindade',
    replyIntro:
      'Localizei o mistério central da fé em **Santíssima Trindade**.',
    highlights:
      '• Bíblia: Mateus 28, 19; 2 Coríntios 13, 13; João 14-15\n• Catecismo: CIC § 232-267\n• Vaticano: Concílios de Niceia (325) e Constantinopla (381)\n• Livros: De Trinitate (Santo Agostinho)',
  },
  {
    key: 'batismo',
    keywords: [
      'batismo',
      'batizar',
      'batizado',
      'criancas',
      'bebes',
      'padrinho',
      'padrinhos',
      'agua e espirito',
      'pecado original',
    ],
    query: 'Santo Batismo e Regeneração Cristã',
    title: 'Santo Batismo',
    replyIntro:
      'Localizei todas as fontes sobre o **Santo Batismo** (incluindo o Batismo de crianças).',
    highlights:
      '• Bíblia: João 3, 5; Mateus 28, 19; Atos 2, 38-39\n• Catecismo: CIC § 1213-1284\n• Vaticano: Instrução Pastoralis Actio (1980) e Direito Canônico (Cân. 849-878)\n• Livros: Suma Teológica (IIIª, q. 66-71)',
  },
  {
    key: 'oracao',
    keywords: [
      'oracao',
      'rezar',
      'lectio divina',
      'rosario',
      'terco',
      'contemplacao',
      'pai nosso',
      'meditacao',
      'teresa de avila',
    ],
    query: 'Oração Cristã, Contemplação e Lectio Divina',
    title: 'Oração, Rosário & Lectio Divina',
    replyIntro:
      'Localizei o guia sobre **Oração Cristã, Contemplação e Lectio Divina**.',
    highlights:
      '• Bíblia: Mateus 6, 5-13 (Pai-Nosso) e 1 Tessalonicenses 5, 17\n• Catecismo: Quarta Parte inteira (CIC § 2558-2865)\n• Vaticano: Carta Apostólica Rosarium Virginis Mariae (São João Paulo II)\n• Livros: Castelo Interior (Santa Teresa de Ávila)',
  },
];

function detectPreferredCategory(normText: string): SourceCategory {
  if (/podcast|youtube|video|videos|hashtag|spotify|ouvir|assistir/.test(normText)) {
    return 'multimidia';
  }
  if (/biblia|versiculo|evangelho|testamento|escritura/.test(normText)) {
    return 'biblia';
  }
  if (/catecismo|cic|paragrafo/.test(normText)) {
    return 'catecismo';
  }
  if (/vaticano|enciclica|concilio|papa|canonico|bula|magisterio/.test(normText)) {
    return 'vaticano';
  }
  if (/livro|livros|patristica|sao tomas|agostinho|suma|doutor/.test(normText)) {
    return 'livros';
  }
  return 'todos';
}

export function CatholicChatbotAgent({
  apiKey,
  selectedModel,
  currentTerm,
  onSelectTopic,
}: CatholicChatbotAgentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [interactionId, setInteractionId] = useState<string | undefined>(
    undefined
  );
  const [messages, setMessages] = useState<AgentMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Paz e bem! ✠ Sou o **Verbum IA**, seu agente teológico.\n\nDiga-me o que você procura (mesmo que não saiba o termo técnico exato) e eu localizo o tópico na **Bíblia**, no **Catecismo**, no **Arquivo do Vaticano**, em **Livros** e em **Podcasts/YouTube**.',
      actions: [
        {
          label: '📖 Ver Eucaristia',
          query: 'Eucaristia e Transubstanciação',
          category: 'todos',
          kind: 'topic',
        },
        {
          label: '🎙️ Podcasts & YouTube',
          query: currentTerm || 'Eucaristia e Transubstanciação',
          category: 'multimidia',
          kind: 'media',
        },
      ],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking, isOpen]);

  const generateLocalResponse = (userText: string): AgentMessage => {
    const norm = normalizeQuery(userText);
    const preferredCat = detectPreferredCategory(norm);

    const matched = TOPIC_INTENTS.find((intent) =>
      intent.keywords.some((kw) => norm.includes(kw))
    );

    if (matched) {
      const actions: ChatAction[] = [
        {
          label: `📖 Abrir "${matched.title}"`,
          query: matched.query,
          category: preferredCat,
          kind: 'topic',
        },
        {
          label: '🎙️ Podcasts, YouTube & #',
          query: matched.query,
          category: 'multimidia',
          kind: 'media',
        },
      ];
      return {
        id: 'bot-' + Date.now(),
        role: 'assistant',
        text: `${matched.replyIntro}\n\n${matched.highlights}\n\nClique em um dos botões abaixo para abrir imediatamente este estudo no portal:`,
        actions,
      };
    }

    // Extract a clean topic phrase from free-form question
    const cleanedTopic = userText
      .replace(
        /^(onde encontro|onde achar|me fale sobre|fale sobre|quero saber sobre|o que a igreja diz sobre|o que e|pesquisar|buscar|indique podcasts sobre|videos sobre)\s+/i,
        ''
      )
      .replace(/[?!.]+$/, '')
      .trim();

    const searchPhrase = cleanedTopic.length >= 2 ? cleanedTopic : userText.trim();

    return {
      id: 'bot-' + Date.now(),
      role: 'assistant',
      text: `Posso localizar referências completas sobre **"${searchPhrase}"** na Sagrada Escritura, no Catecismo da Igreja Católica (CIC), no Arquivo do Vaticano (vatican.va), em obras dos Doutores da Igreja e em Podcasts/YouTube.\n\nClique abaixo para carregar este tema no portal agora:`,
      actions: [
        {
          label: `🔍 Pesquisar "${searchPhrase}" no Portal`,
          query: searchPhrase,
          category: preferredCat,
          kind: 'topic',
        },
        {
          label: `🎙️ Buscar Podcasts & YouTube`,
          query: searchPhrase,
          category: 'multimidia',
          kind: 'media',
        },
      ],
    };
  };

  const handleSend = async (rawText?: string) => {
    const textToSend = (rawText ?? input).trim();
    if (!textToSend || isThinking) return;

    const userMsg: AgentMessage = {
      id: 'usr-' + Date.now(),
      role: 'user',
      text: textToSend,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    const cleanKey = (apiKey || '').trim();
    const norm = normalizeQuery(textToSend);
    const preferredCat = detectPreferredCategory(norm);
    const matchedLocal = TOPIC_INTENTS.find((intent) =>
      intent.keywords.some((kw) => norm.includes(kw))
    );

    if (cleanKey) {
      try {
        const ai = new GoogleGenAI({ apiKey: cleanKey });
        const availableTopics = Object.values(CURATED_TERMS)
          .map((t) => t.term)
          .join(', ');

        const interaction = await ai.interactions.create({
          model: selectedModel,
          system_instruction: `Você é o Verbum IA, um agente chatbot católico acolhedor e preciso que ajuda o usuário a localizar tópicos religiosos na Bíblia Católica, no Catecismo da Igreja Católica (CIC §), nos Arquivos do Vaticano, em Livros Clássicos e em Podcasts/YouTube. Tópicos principais do acervo: ${availableTopics}. Responda de forma objetiva (máximo 2 parágrafos curtos + lista rápida de onde encontrar) em português do Brasil.`,
          input: textToSend,
          ...(interactionId ? { previous_interaction_id: interactionId } : {}),
        });

        if (interaction.output_text) {
          setInteractionId(interaction.id);
          const suggestedQuery = matchedLocal ? matchedLocal.query : textToSend;
          setMessages((prev) => [
            ...prev,
            {
              id: 'bot-' + Date.now(),
              role: 'assistant',
              text: interaction.output_text || '',
              actions: [
                {
                  label: `📖 Abrir Estudo no Portal`,
                  query: suggestedQuery,
                  category: preferredCat,
                  kind: 'topic',
                },
                {
                  label: '🎙️ Podcasts & YouTube',
                  query: suggestedQuery,
                  category: 'multimidia',
                  kind: 'media',
                },
              ],
            },
          ]);
          setIsThinking(false);
          return;
        }
      } catch {
        // Fallback automático local
      }
    }

    // Resposta automática rápida e inteligente
    setTimeout(() => {
      const reply = generateLocalResponse(textToSend);
      setMessages((prev) => [...prev, reply]);
      setIsThinking(false);
    }, 350);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Abrir Agente de IA Teológico"
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            right: '1.5rem',
            zIndex: 90,
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.85rem 1.25rem',
            borderRadius: '999px',
            border: '1.5px solid var(--gold-light)',
            background: 'linear-gradient(135deg, #7c1d24 0%, #4e1015 100%)',
            color: '#fff',
            fontWeight: 600,
            fontSize: '0.9rem',
            cursor: 'pointer',
            boxShadow: '0 10px 30px rgba(31, 25, 22, 0.38)',
          }}
        >
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#4caf50',
              boxShadow: '0 0 8px #4caf50',
            }}
          />
          <MessageCircle size={19} color="#e7c873" />
          <span>Agente IA • Localizar Tópicos</span>
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '1.25rem',
            right: '1.25rem',
            width: 'min(410px, calc(100vw - 2rem))',
            height: 'min(590px, calc(100vh - 2.5rem))',
            zIndex: 95,
            background: 'var(--bg-card)',
            border: '1.5px solid var(--gold-primary)',
            borderRadius: '16px',
            boxShadow: '0 18px 50px rgba(0, 0, 0, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Chat Header */}
          <div
            style={{
              background: 'var(--bg-header)',
              color: '#fff',
              padding: '0.95rem 1.1rem',
              borderBottom: '2px solid var(--gold-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'rgba(212, 168, 67, 0.22)',
                  border: '1px solid var(--gold-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold-light)',
                  fontWeight: 700,
                }}
              >
                ✠
              </div>
              <div>
                <div
                  className="font-display"
                  style={{ fontSize: '0.95rem', fontWeight: 700 }}
                >
                  Verbum IA — Guia Teológico
                </div>
                <div
                  style={{
                    fontSize: '0.72rem',
                    color: '#d4c5b1',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <Sparkles size={11} color="#81c784" />
                  <span>Online • Localizador de Tópicos Católicos</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button
                onClick={() => {
                  setInteractionId(undefined);
                  setMessages((prev) => [prev[0]]);
                }}
                title="Limpar conversa"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: 'none',
                  color: '#d4c5b1',
                  padding: '0.35rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                }}
              >
                <Trash2 size={15} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Fechar chat"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  color: '#fff',
                  padding: '0.35rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div
            ref={scrollRef}
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              background: 'var(--bg-primary)',
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '90%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                <div
                  style={{
                    padding: '0.75rem 0.95rem',
                    borderRadius:
                      msg.role === 'user'
                        ? '12px 12px 2px 12px'
                        : '12px 12px 12px 2px',
                    background:
                      msg.role === 'user' ? 'var(--crimson)' : 'var(--bg-card)',
                    color:
                      msg.role === 'user' ? '#ffffff' : 'var(--text-primary)',
                    border:
                      msg.role === 'assistant'
                        ? '1px solid var(--border-color)'
                        : 'none',
                    fontSize: '0.86rem',
                    lineHeight: 1.55,
                    whiteSpace: 'pre-wrap',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  {msg.text.replace(/\*\*/g, '')}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {msg.actions.map((act, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          onSelectTopic(act.query, act.category);
                          if (window.innerWidth < 768) {
                            setIsOpen(false);
                          }
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.4rem 0.7rem',
                          borderRadius: '8px',
                          border: '1px solid var(--gold-primary)',
                          background: 'var(--gold-bg)',
                          color: 'var(--text-primary)',
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {act.kind === 'media' ? (
                          <Headphones size={13} color="var(--crimson)" />
                        ) : (
                          <BookOpen size={13} color="var(--gold-primary)" />
                        )}
                        <span>{act.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isThinking && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '0.65rem 0.9rem',
                  borderRadius: '10px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                }}
              >
                <Compass size={13} style={{ marginRight: '0.35rem' }} />
                Consultando fontes teológicas...
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div
            style={{
              padding: '0.5rem 0.85rem',
              background: 'var(--bg-secondary)',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              gap: '0.35rem',
              overflowX: 'auto',
            }}
          >
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                style={{
                  whiteSpace: 'nowrap',
                  padding: '0.28rem 0.65rem',
                  borderRadius: '999px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.73rem',
                  cursor: 'pointer',
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              display: 'flex',
              gap: '0.45rem',
              padding: '0.75rem',
              background: 'var(--bg-card)',
              borderTop: '1px solid var(--border-color)',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte qual tópico deseja localizar..."
              style={{
                flex: 1,
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontSize: '0.86rem',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              disabled={isThinking}
              style={{
                padding: '0.6rem 0.9rem',
                borderRadius: '8px',
                border: 'none',
                background: 'var(--crimson)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
