import React, { useState, useEffect } from 'react';
import {
  Search,
  BookOpen,
  ScrollText,
  Landmark,
  Library,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  Moon,
  Sun,
  Bookmark,
  MessageSquare,
  Send,
  Compass,
  Info,
  X,
  RefreshCw,
  Headphones,
  Youtube,
  Hash,
  Play,
  Radio,
} from 'lucide-react';
import {
  CatholicSearchResult,
  SourceCategory,
  FollowUpMessage,
} from './types/catholic';
import { CURATED_TERMS, QUICK_TOPICS } from './data/curatedTerms';
import {
  searchCatholicTermWithAI,
  askFollowUpQuestionWithAI,
} from './services/geminiService';
import { CatholicChatbotAgent } from './components/CatholicChatbotAgent';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<SourceCategory>('todos');
  const [currentResult, setCurrentResult] = useState<CatholicSearchResult>(
    CURATED_TERMS.eucaristia
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Gemini API Automatic Configuration
  const [apiKey, setApiKey] = useState<string>(() => {
    return (
      localStorage.getItem('verbum_fidei_gemini_key') ||
      (import.meta as unknown as { env?: Record<string, string> }).env
        ?.VITE_GEMINI_API_KEY ||
      ''
    );
  });
  const [selectedModel, setSelectedModel] = useState<
    'gemini-3.8-flash' | 'gemini-4-argon'
  >('gemini-3.8-flash');
  const [isApiModalOpen, setIsApiModalOpen] = useState<boolean>(false);
  const [tempKeyInput, setTempKeyInput] = useState<string>(apiKey);

  // Saved Terms & History
  const [savedTerms, setSavedTerms] = useState<CatholicSearchResult[]>(() => {
    try {
      const saved = localStorage.getItem('verbum_fidei_saved');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Follow-up Theological Chat
  const [followUpMessages, setFollowUpMessages] = useState<FollowUpMessage[]>(
    []
  );
  const [followUpInput, setFollowUpInput] = useState<string>('');
  const [isAskingFollowUp, setIsAskingFollowUp] = useState<boolean>(false);
  const [activeInteractionId, setActiveInteractionId] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('verbum_fidei_saved', JSON.stringify(savedTerms));
    } catch {
      // ignore storage errors
    }
  }, [savedTerms]);

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = tempKeyInput.trim();
    setApiKey(cleaned);
    localStorage.setItem('verbum_fidei_gemini_key', cleaned);
    setIsApiModalOpen(false);
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const isTermSaved = savedTerms.some(
    (item) => item.term.toLowerCase() === currentResult.term.toLowerCase()
  );

  const toggleSaveCurrentTerm = () => {
    if (isTermSaved) {
      setSavedTerms((prev) =>
        prev.filter(
          (item) => item.term.toLowerCase() !== currentResult.term.toLowerCase()
        )
      );
    } else {
      setSavedTerms((prev) => [currentResult, ...prev]);
    }
  };

  const executeSearch = async (queryToRun: string) => {
    const trimmed = queryToRun.trim();
    if (!trimmed) return;

    setErrorMsg(null);
    setFollowUpMessages([]);
    setActiveInteractionId(undefined);
    setIsLoading(true);

    try {
      const aiResult = await searchCatholicTermWithAI(
        trimmed,
        apiKey,
        selectedModel
      );
      setCurrentResult(aiResult);
      setActiveInteractionId(aiResult.interactionId);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Erro inesperado ao realizar a consulta.';
      setErrorMsg(`Aviso na consulta: ${message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(searchQuery);
  };

  const handleQuickTopic = (topicId: string, label: string) => {
    setSearchQuery(label);
    if (CURATED_TERMS[topicId]) {
      setErrorMsg(null);
      setFollowUpMessages([]);
      setActiveInteractionId(undefined);
      setCurrentResult(CURATED_TERMS[topicId]);
    } else {
      executeSearch(label);
    }
  };

  const handleRelatedTermClick = (term: string) => {
    setSearchQuery(term);
    executeSearch(term);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFollowUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const question = followUpInput.trim();
    if (!question) return;

    setFollowUpInput('');
    setFollowUpMessages((prev) => [
      ...prev,
      { role: 'user', content: question },
    ]);
    setIsAskingFollowUp(true);

    try {
      const response = await askFollowUpQuestionWithAI(
        question,
        apiKey,
        activeInteractionId,
        currentResult,
        selectedModel
      );
      setActiveInteractionId(response.interactionId);
      setFollowUpMessages((prev) => [
        ...prev,
        { role: 'assistant', content: response.answer },
      ]);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Não foi possível processar a pergunta.';
      setFollowUpMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Aviso: ${message}`,
        },
      ]);
    } finally {
      setIsAskingFollowUp(false);
    }
  };

  const mediaSection = currentResult.mediaSection || {
    hashtags: [],
    podcasts: [],
    youtubeVideos: [],
  };

  const totalReferences =
    currentResult.bibleReferences.length +
    currentResult.catechismReferences.length +
    currentResult.vaticanArchiveReferences.length +
    currentResult.bookReferences.length +
    (mediaSection.podcasts.length + mediaSection.youtubeVideos.length);

  const encodedTerm = encodeURIComponent(currentResult.term);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navigation Bar */}
      <header
        style={{
          background: 'var(--bg-header)',
          borderBottom: '2px solid var(--gold-primary)',
          color: '#f7f1e5',
          position: 'sticky',
          top: 0,
          zIndex: 40,
          boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
        }}
      >
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            padding: '0.85rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          {/* Brand Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(212,168,67,0.25) 0%, rgba(124,29,36,0.6) 100%)',
                border: '1.5px solid var(--gold-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--gold-light)',
                fontWeight: 700,
                fontSize: '1.25rem',
                fontFamily: 'Cinzel, serif',
              }}
              title="Verbum Fidei — Pesquisa Católica"
            >
              ✠
            </div>
            <div>
              <div
                className="font-display"
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                VERBUM FIDEI
                <span
                  style={{
                    fontSize: '0.68rem',
                    padding: '0.15rem 0.5rem',
                    borderRadius: '999px',
                    background: 'rgba(212, 168, 67, 0.2)',
                    border: '1px solid var(--gold-primary)',
                    color: 'var(--gold-light)',
                    fontFamily: 'Inter, sans-serif',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  Index Theologicus
                </span>
              </div>
              <p
                style={{
                  fontSize: '0.78rem',
                  color: '#d4c5b1',
                  margin: 0,
                }}
              >
                Bíblia • Catecismo • Vaticano • Patrística • Podcasts, YouTube & #
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <button
              onClick={() => setIsSavedDrawerOpen(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid rgba(231, 200, 115, 0.35)',
                background: 'rgba(255, 255, 255, 0.06)',
                color: '#f5ebd9',
                cursor: 'pointer',
                fontSize: '0.82rem',
                fontWeight: 500,
              }}
            >
              <Bookmark size={15} color="var(--gold-light)" />
              <span>Estudos Salvos ({savedTerms.length})</span>
            </button>

            <button
              onClick={() => {
                setTempKeyInput(apiKey);
                setIsApiModalOpen(true);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.45rem 0.9rem',
                borderRadius: '8px',
                border: '1px solid rgba(92, 184, 92, 0.65)',
                background: 'rgba(46, 125, 50, 0.26)',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
              title="Motor IA Gemini configurado no modo automático"
            >
              <Sparkles size={15} color="#81c784" />
              <span>⚡ IA Gemini ({selectedModel})</span>
            </button>

            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              style={{
                padding: '0.45rem',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.06)',
                color: 'var(--gold-light)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              title={
                theme === 'light'
                  ? 'Alternar para Modo Noturno'
                  : 'Alternar para Modo Pergaminho'
              }
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Search Section */}
      <section
        style={{
          background: 'var(--bg-header)',
          padding: '2.5rem 1.5rem 2.25rem',
          color: '#f8f2e7',
          borderBottom: '1px solid var(--border-color)',
          position: 'relative',
        }}
      >
        <div style={{ maxWidth: '920px', margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.28rem 0.85rem',
              borderRadius: '999px',
              background: 'rgba(184, 137, 40, 0.18)',
              border: '1px solid rgba(231, 200, 115, 0.35)',
              color: 'var(--gold-light)',
              fontSize: '0.78rem',
              marginBottom: '0.9rem',
            }}
          >
            <Compass size={14} />
            <span>
              Bíblia • Catecismo • Arquivos do Vaticano • Patrística • Podcasts • YouTube • #
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.4rem)',
              fontWeight: 700,
              marginBottom: '0.6rem',
              color: '#ffffff',
              lineHeight: 1.25,
            }}
          >
            Onde Encontrar na Tradição e no Magistério Católico
          </h1>
          <p
            style={{
              fontSize: '0.98rem',
              color: '#d8cbb8',
              maxWidth: '720px',
              margin: '0 auto 1.6rem',
            }}
          >
            Pesquise por qualquer palavra-chave ou tema e descubra referências na{' '}
            <strong>Bíblia</strong>, <strong>Catecismo</strong>,{' '}
            <strong>Vaticano</strong>, <strong>Livros</strong> e também em{' '}
            <strong>Podcasts, canais do YouTube e hashtags (#)</strong>.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleFormSubmit}
            style={{
              display: 'flex',
              gap: '0.55rem',
              maxWidth: '780px',
              margin: '0 auto 1.25rem',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                flex: '1 1 420px',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Search
                size={20}
                style={{
                  position: 'absolute',
                  left: '1rem',
                  color: '#8c7a65',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ex: Eucaristia, Purgatório, Batismo, Confissão, Oração, Rosário, São Tomás..."
                style={{
                  width: '100%',
                  padding: '0.95rem 1rem 0.95rem 2.85rem',
                  borderRadius: '10px',
                  border: '1.5px solid var(--gold-primary)',
                  background: '#fffdf9',
                  color: '#1f1916',
                  fontSize: '0.98rem',
                  outline: 'none',
                  boxShadow: '0 6px 24px rgba(0,0,0,0.2)',
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                padding: '0.95rem 1.5rem',
                borderRadius: '10px',
                border: '1px solid var(--gold-light)',
                background:
                  'linear-gradient(135deg, #b88928 0%, #966b16 100%)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: isLoading ? 'wait' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 6px 20px rgba(184, 137, 40, 0.35)',
              }}
            >
              {isLoading ? (
                <>
                  <RefreshCw size={18} className="animate-pulse-gold" />
                  <span>Pesquisando nas Fontes...</span>
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  <span>Pesquisar Termo</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Curated Topics */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.45rem',
            }}
          >
            <span
              style={{
                fontSize: '0.78rem',
                color: 'var(--gold-light)',
                fontWeight: 600,
                marginRight: '0.25rem',
              }}
            >
              Temas Rápidos:
            </span>
            {QUICK_TOPICS.map((topic) => {
              const isSelected =
                currentResult.term.toLowerCase() ===
                CURATED_TERMS[topic.id]?.term.toLowerCase();
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleQuickTopic(topic.id, topic.label)}
                  style={{
                    padding: '0.32rem 0.75rem',
                    borderRadius: '999px',
                    border: isSelected
                      ? '1px solid var(--gold-light)'
                      : '1px solid rgba(255,255,255,0.2)',
                    background: isSelected
                      ? 'rgba(184, 137, 40, 0.35)'
                      : 'rgba(255,255,255,0.07)',
                    color: '#f5ebd9',
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <main
        style={{
          maxWidth: '1240px',
          width: '100%',
          margin: '0 auto',
          padding: '1.75rem 1.5rem 4rem',
          flex: 1,
        }}
      >
        {errorMsg && (
          <div
            style={{
              padding: '1rem 1.25rem',
              borderRadius: '10px',
              background: 'rgba(124, 29, 36, 0.12)',
              border: '1px solid var(--crimson)',
              color: 'var(--text-primary)',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Info size={20} color="var(--crimson)" />
              <span style={{ fontSize: '0.92rem' }}>{errorMsg}</span>
            </div>
            <button
              onClick={() => setErrorMsg(null)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          </div>
        )}

        {isLoading && (
          <div
            style={{
              padding: '3rem 2rem',
              borderRadius: '14px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              textAlign: 'center',
              marginBottom: '2rem',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            <div
              className="animate-pulse-gold font-display"
              style={{
                fontSize: '1.35rem',
                color: 'var(--gold-primary)',
                marginBottom: '0.5rem',
                fontWeight: 700,
              }}
            >
              ✠ Compilando Bíblia, Catecismo, Vaticano, Patrística, Podcasts & YouTube...
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              O motor teológico (<strong>{selectedModel}</strong>) está
              estruturando todas as referências oficiais para{' '}
              <strong>"{searchQuery}"</strong>.
            </p>
          </div>
        )}

        {/* Term Header / Overview Card */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderTop: '4px solid var(--gold-primary)',
            borderRadius: '14px',
            padding: '1.75rem',
            marginBottom: '1.5rem',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1rem',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  flexWrap: 'wrap',
                  marginBottom: '0.35rem',
                }}
              >
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '6px',
                    background: 'rgba(46, 125, 50, 0.15)',
                    color: '#2e7d32',
                    border: '1px solid currentColor',
                  }}
                >
                  ⚡ Motor Teológico & Multimídia ({selectedModel})
                </span>
                <span
                  className="font-serif-quote"
                  style={{
                    fontSize: '1.05rem',
                    fontStyle: 'italic',
                    color: 'var(--crimson)',
                    fontWeight: 600,
                  }}
                >
                  Latim: {currentResult.latinTerm}
                </span>
              </div>

              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(1.45rem, 2.5vw, 2rem)',
                  color: 'var(--text-primary)',
                  fontWeight: 700,
                }}
              >
                {currentResult.term}
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                onClick={toggleSaveCurrentTerm}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.5rem 0.85rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: isTermSaved
                    ? 'var(--gold-bg)'
                    : 'var(--bg-secondary)',
                  color: isTermSaved
                    ? 'var(--gold-primary)'
                    : 'var(--text-primary)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Bookmark
                  size={15}
                  fill={isTermSaved ? 'currentColor' : 'none'}
                />
                <span>{isTermSaved ? 'Salvo' : 'Salvar Estudo'}</span>
              </button>
            </div>
          </div>

          <p
            style={{
              fontSize: '0.88rem',
              color: 'var(--text-muted)',
              marginBottom: '0.85rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px dashed var(--border-color)',
            }}
          >
            <strong>Etimologia e Sentido Clássico:</strong>{' '}
            {currentResult.etymology}
          </p>

          <p
            style={{
              fontSize: '1.02rem',
              color: 'var(--text-primary)',
              lineHeight: 1.75,
              marginBottom: '1.25rem',
            }}
          >
            {currentResult.summary}
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.45rem',
            }}
          >
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--text-secondary)',
              }}
            >
              Termos Correlatos:
            </span>
            {currentResult.relatedTerms.map((rel) => (
              <button
                key={rel}
                onClick={() => handleRelatedTermClick(rel)}
                style={{
                  padding: '0.25rem 0.65rem',
                  borderRadius: '6px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                {rel} →
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '0.6rem',
            flexWrap: 'wrap',
            marginBottom: '1.75rem',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '1rem',
          }}
        >
          {[
            {
              id: 'todos' as SourceCategory,
              label: 'Todas as Fontes',
              count: totalReferences,
              icon: <Compass size={16} />,
            },
            {
              id: 'biblia' as SourceCategory,
              label: 'Bíblia Sagrada',
              count: currentResult.bibleReferences.length,
              icon: <BookOpen size={16} />,
            },
            {
              id: 'catecismo' as SourceCategory,
              label: 'Catecismo (CIC)',
              count: currentResult.catechismReferences.length,
              icon: <ScrollText size={16} />,
            },
            {
              id: 'vaticano' as SourceCategory,
              label: 'Arquivo do Vaticano',
              count: currentResult.vaticanArchiveReferences.length,
              icon: <Landmark size={16} />,
            },
            {
              id: 'livros' as SourceCategory,
              label: 'Livros & Patrística',
              count: currentResult.bookReferences.length,
              icon: <Library size={16} />,
            },
            {
              id: 'multimidia' as SourceCategory,
              label: 'Podcasts, YouTube & #',
              count:
                mediaSection.podcasts.length +
                mediaSection.youtubeVideos.length +
                (mediaSection.hashtags.length > 0 ? 1 : 0),
              icon: <Headphones size={16} />,
            },
          ].map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.65rem 1.1rem',
                  borderRadius: '10px',
                  border: active
                    ? '1.5px solid var(--crimson)'
                    : '1px solid var(--border-color)',
                  background: active ? 'var(--crimson)' : 'var(--bg-card)',
                  color: active ? '#ffffff' : 'var(--text-primary)',
                  fontWeight: active ? 600 : 500,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  boxShadow: active ? 'var(--shadow-hover)' : 'none',
                  transition: 'all 0.15s ease',
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span
                  style={{
                    padding: '0.1rem 0.45rem',
                    borderRadius: '999px',
                    fontSize: '0.74rem',
                    background: active
                      ? 'rgba(255,255,255,0.22)'
                      : 'var(--bg-secondary)',
                    color: active ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 1. SAGRADA ESCRITURA (BÍBLIA) */}
        {(activeCategory === 'todos' || activeCategory === 'biblia') && (
          <section style={{ marginBottom: '2.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  padding: '0.5rem',
                  borderRadius: '8px',
                  background: 'var(--gold-bg)',
                  color: 'var(--gold-primary)',
                  display: 'flex',
                }}
              >
                <BookOpen size={20} />
              </div>
              <div>
                <h3
                  className="font-display"
                  style={{ fontSize: '1.25rem', fontWeight: 700 }}
                >
                  1. Onde Encontrar na Bíblia Sagrada
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Passagens do Antigo e Novo Testamento (Cânon Católico de 73
                  livros)
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                gap: '1.15rem',
              }}
            >
              {currentResult.bibleReferences.map((item, idx) => {
                const cardId = `bible-${idx}`;
                return (
                  <div
                    key={cardId}
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      padding: '1.35rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: 'var(--shadow-soft)',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.5rem',
                          marginBottom: '0.6rem',
                        }}
                      >
                        <span
                          style={{
                            fontWeight: 700,
                            fontSize: '0.95rem',
                            color: 'var(--crimson)',
                            background: 'rgba(124, 29, 36, 0.09)',
                            padding: '0.2rem 0.65rem',
                            borderRadius: '6px',
                          }}
                        >
                          📖 {item.reference}
                        </span>
                        <span
                          style={{
                            fontSize: '0.73rem',
                            padding: '0.18rem 0.55rem',
                            borderRadius: '999px',
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-secondary)',
                            fontWeight: 600,
                          }}
                        >
                          {item.testament}
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: '0.82rem',
                          color: 'var(--text-muted)',
                          marginBottom: '0.65rem',
                          fontWeight: 600,
                        }}
                      >
                        {item.book}
                      </div>

                      <blockquote
                        className="font-serif-quote"
                        style={{
                          fontSize: '1.12rem',
                          fontStyle: 'italic',
                          color: 'var(--text-primary)',
                          borderLeft: '3px solid var(--gold-primary)',
                          paddingLeft: '0.85rem',
                          margin: '0 0 0.85rem 0',
                          lineHeight: 1.55,
                        }}
                      >
                        {item.quote}
                      </blockquote>

                      <p
                        style={{
                          fontSize: '0.87rem',
                          color: 'var(--text-secondary)',
                          marginBottom: '1rem',
                        }}
                      >
                        <strong>Exegese:</strong> {item.commentary}
                      </p>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: '0.75rem',
                        borderTop: '1px solid var(--border-color)',
                      }}
                    >
                      <button
                        onClick={() =>
                          handleCopyText(
                            `${item.reference} (${item.book}): ${item.quote}`,
                            cardId
                          )
                        }
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-muted)',
                          fontSize: '0.78rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          cursor: 'pointer',
                        }}
                      >
                        {copiedId === cardId ? (
                          <>
                            <Check size={14} color="#2e7d32" />
                            <span style={{ color: '#2e7d32' }}>Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            <span>Copiar versículo</span>
                          </>
                        )}
                      </button>

                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: 'var(--gold-primary)',
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                        }}
                      >
                        <span>Abrir Escritura</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 2. CATECISMO DA IGREJA CATÓLICA (CIC) */}
        {(activeCategory === 'todos' || activeCategory === 'catecismo') && (
          <section style={{ marginBottom: '2.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  padding: '0.5rem',
                  borderRadius: '8px',
                  background: 'var(--gold-bg)',
                  color: 'var(--gold-primary)',
                  display: 'flex',
                }}
              >
                <ScrollText size={20} />
              </div>
              <div>
                <h3
                  className="font-display"
                  style={{ fontSize: '1.25rem', fontWeight: 700 }}
                >
                  2. Onde Encontrar no Catecismo da Igreja Católica (CIC)
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Numeração oficial dos parágrafos (§), Partes e Seções do
                  Catecismo promulgado por São João Paulo II
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))',
                gap: '1.15rem',
              }}
            >
              {currentResult.catechismReferences.map((item, idx) => {
                const cardId = `cic-${idx}`;
                return (
                  <div
                    key={cardId}
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      padding: '1.4rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: 'var(--shadow-soft)',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          marginBottom: '0.5rem',
                        }}
                      >
                        <span
                          style={{
                            fontWeight: 700,
                            fontSize: '0.95rem',
                            color: '#fff',
                            background: 'var(--gold-primary)',
                            padding: '0.22rem 0.7rem',
                            borderRadius: '6px',
                          }}
                        >
                          📜 {item.paragraphs}
                        </span>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-muted)',
                            fontWeight: 600,
                          }}
                        >
                          {item.part}
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: '0.83rem',
                          fontWeight: 600,
                          color: 'var(--crimson)',
                          marginBottom: '0.75rem',
                        }}
                      >
                        {item.section}
                      </div>

                      <blockquote
                        className="font-serif-quote"
                        style={{
                          fontSize: '1.1rem',
                          fontStyle: 'italic',
                          color: 'var(--text-primary)',
                          borderLeft: '3px solid var(--crimson)',
                          paddingLeft: '0.85rem',
                          margin: '0 0 0.85rem 0',
                          lineHeight: 1.55,
                        }}
                      >
                        {item.quote}
                      </blockquote>

                      <p
                        style={{
                          fontSize: '0.87rem',
                          color: 'var(--text-secondary)',
                          marginBottom: '1rem',
                        }}
                      >
                        <strong>Guia de Estudo:</strong> {item.explanation}
                      </p>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: '0.75rem',
                        borderTop: '1px solid var(--border-color)',
                      }}
                    >
                      <button
                        onClick={() =>
                          handleCopyText(
                            `${item.paragraphs} (${item.part} - ${item.section}): ${item.quote}`,
                            cardId
                          )
                        }
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-muted)',
                          fontSize: '0.78rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          cursor: 'pointer',
                        }}
                      >
                        {copiedId === cardId ? (
                          <>
                            <Check size={14} color="#2e7d32" />
                            <span style={{ color: '#2e7d32' }}>Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            <span>Copiar parágrafo</span>
                          </>
                        )}
                      </button>

                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: 'var(--gold-primary)',
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                        }}
                      >
                        <span>Ler no Catecismo (Vatican.va)</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 3. ARQUIVO DO VATICANO & DOCUMENTOS PONTIFÍCIOS */}
        {(activeCategory === 'todos' || activeCategory === 'vaticano') && (
          <section style={{ marginBottom: '2.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  padding: '0.5rem',
                  borderRadius: '8px',
                  background: 'var(--gold-bg)',
                  color: 'var(--gold-primary)',
                  display: 'flex',
                }}
              >
                <Landmark size={20} />
              </div>
              <div>
                <h3
                  className="font-display"
                  style={{ fontSize: '1.25rem', fontWeight: 700 }}
                >
                  3. Onde Encontrar no Arquivo do Vaticano & Magistério
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Concílios Ecumênicos, Cartas Encíclicas, Exortações
                  Apostólicas, Bulas e Código de Direito Canônico
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                gap: '1.15rem',
              }}
            >
              {currentResult.vaticanArchiveReferences.map((doc, idx) => (
                <div
                  key={`vat-${idx}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.55rem',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '6px',
                          background: 'var(--gold-bg)',
                          color: 'var(--gold-primary)',
                        }}
                      >
                        🏛️ {doc.documentType}
                      </span>
                      <span
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: 'var(--text-muted)',
                        }}
                      >
                        Ano: {doc.year}
                      </span>
                    </div>

                    <h4
                      className="font-display"
                      style={{
                        fontSize: '1.03rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        marginBottom: '0.35rem',
                      }}
                    >
                      {doc.title}
                    </h4>

                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--crimson)',
                        fontWeight: 600,
                        marginBottom: '0.6rem',
                      }}
                    >
                      {doc.authorOrPope} • Localização: {doc.sectionOrCanon}
                    </div>

                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '1rem',
                      }}
                    >
                      {doc.excerpt}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      paddingTop: '0.75rem',
                      borderTop: '1px solid var(--border-color)',
                    }}
                  >
                    <a
                      href={doc.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--crimson)',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                    >
                      <span>Consultar no Arquivo do Vaticano</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. LIVROS RELACIONADOS, PATRÍSTICA & DOUTORES DA IGREJA */}
        {(activeCategory === 'todos' || activeCategory === 'livros') && (
          <section style={{ marginBottom: '2.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  padding: '0.5rem',
                  borderRadius: '8px',
                  background: 'var(--gold-bg)',
                  color: 'var(--gold-primary)',
                  display: 'flex',
                }}
              >
                <Library size={20} />
              </div>
              <div>
                <h3
                  className="font-display"
                  style={{ fontSize: '1.25rem', fontWeight: 700 }}
                >
                  4. Onde Encontrar em Livros, Patrística & Doutores da Igreja
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Obras clássicas de santos, teólogos e filósofos católicos com
                  indicação exata de livro, parte ou questão
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                gap: '1.15rem',
              }}
            >
              {currentResult.bookReferences.map((book, idx) => (
                <div
                  key={`book-${idx}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          padding: '0.18rem 0.6rem',
                          borderRadius: '6px',
                          background: 'var(--bg-secondary)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        📚 {book.era}
                      </span>
                    </div>

                    <h4
                      className="font-display"
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {book.title}
                    </h4>

                    <div
                      style={{
                        fontSize: '0.86rem',
                        fontWeight: 600,
                        color: 'var(--gold-primary)',
                        marginBottom: '0.65rem',
                      }}
                    >
                      Autor: {book.author}
                    </div>

                    <div
                      style={{
                        padding: '0.6rem 0.8rem',
                        borderRadius: '8px',
                        background: 'var(--bg-secondary)',
                        borderLeft: '3px solid var(--gold-primary)',
                        fontSize: '0.83rem',
                        marginBottom: '0.75rem',
                      }}
                    >
                      <strong>Onde achar na obra:</strong> {book.whereToFind}
                    </div>

                    <p
                      style={{
                        fontSize: '0.87rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '1rem',
                      }}
                    >
                      {book.relevance}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      paddingTop: '0.75rem',
                      borderTop: '1px solid var(--border-color)',
                    }}
                  >
                    <a
                      href={book.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--gold-primary)',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                    >
                      <span>Consultar Obra / Referência</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. MULTIMÍDIA: PODCASTS, YOUTUBE & HASHTAGS (#) */}
        {(activeCategory === 'todos' || activeCategory === 'multimidia') && (
          <section style={{ marginBottom: '2.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  padding: '0.5rem',
                  borderRadius: '8px',
                  background: 'rgba(255, 0, 0, 0.1)',
                  color: '#e53935',
                  display: 'flex',
                }}
              >
                <Youtube size={22} />
              </div>
              <div>
                <h3
                  className="font-display"
                  style={{ fontSize: '1.25rem', fontWeight: 700 }}
                >
                  5. Podcasts, YouTube & Hashtags (#) Relacionadas
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Aulas e homilias no YouTube, episódios em podcasts católicos no
                  Spotify/Apple e hashtags oficiais para busca nas redes
                </p>
              </div>
            </div>

            {/* Quick Interactive Search Bar for YouTube & Podcasts */}
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1.5px solid var(--gold-primary)',
                borderRadius: '12px',
                padding: '1.25rem',
                marginBottom: '1.5rem',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                }}
              >
                <div>
                  <h4
                    className="font-display"
                    style={{
                      fontSize: '1.02rem',
                      color: 'var(--text-primary)',
                      marginBottom: '0.2rem',
                    }}
                  >
                    🔍 Pesquisa Direta nos Principais Canais & Plataformas
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Clique para abrir instantaneamente buscas otimizadas sobre{' '}
                    <strong>"{currentResult.term}"</strong>:
                  </p>
                </div>
              </div>

              {/* Direct 1-Click Platform Search Buttons */}
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                }}
              >
                <a
                  href={`https://www.youtube.com/results?search_query=${encodedTerm}+catolico`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    background: '#ff0000',
                    color: '#ffffff',
                    textDecoration: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  <Youtube size={15} />
                  <span>YouTube Geral</span>
                </a>

                <a
                  href={`https://www.youtube.com/results?search_query=padre+paulo+ricardo+${encodedTerm}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  <Play size={13} color="#e53935" />
                  <span>Pe. Paulo Ricardo no YT</span>
                </a>

                <a
                  href={`https://www.youtube.com/results?search_query=frei+gilson+cancao+nova+${encodedTerm}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  <Play size={13} color="#e53935" />
                  <span>Frei Gilson / Canção Nova</span>
                </a>

                <a
                  href={`https://open.spotify.com/search/${encodedTerm}%20catolico/podcasts`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    background: '#1db954',
                    color: '#ffffff',
                    textDecoration: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  <Headphones size={15} />
                  <span>Podcasts no Spotify</span>
                </a>

                <a
                  href={`https://podcasts.apple.com/search?term=${encodedTerm}+catolico`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  <Radio size={14} color="var(--gold-primary)" />
                  <span>Apple Podcasts</span>
                </a>
              </div>
            </div>

            {/* Hashtags Section */}
            {mediaSection.hashtags && mediaSection.hashtags.length > 0 && (
              <div
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '1.25rem',
                  marginBottom: '1.5rem',
                  boxShadow: 'var(--shadow-soft)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '0.85rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Hash size={18} color="var(--gold-primary)" />
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Hashtags (#) Recomendadas para Busca e Redes Sociais
                    </span>
                  </div>

                  <button
                    onClick={() =>
                      handleCopyText(
                        mediaSection.hashtags.join(' '),
                        'all-hashtags'
                      )
                    }
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '6px',
                      border: '1px solid var(--gold-primary)',
                      background: 'var(--gold-bg)',
                      color: 'var(--gold-primary)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {copiedId === 'all-hashtags' ? (
                      <>
                        <Check size={14} color="#2e7d32" />
                        <span style={{ color: '#2e7d32' }}>Hashtags Copiadas!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copiar Todas as #</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.45rem',
                  }}
                >
                  {mediaSection.hashtags.map((tag) => {
                    const tagEncoded = encodeURIComponent(tag);
                    return (
                      <div
                        key={tag}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.3rem 0.65rem',
                          borderRadius: '8px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-color)',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          color: 'var(--crimson)',
                        }}
                      >
                        <span>{tag}</span>
                        <a
                          href={`https://www.youtube.com/results?search_query=${tagEncoded}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Buscar ${tag} no YouTube`}
                          style={{
                            color: '#e53935',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          <Youtube size={13} />
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sub-grid: Podcasts & YouTube Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                gap: '1.15rem',
              }}
            >
              {/* YouTube Video Cards */}
              {mediaSection.youtubeVideos.map((video, idx) => (
                <div
                  key={`yt-${idx}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderLeft: '4px solid #ff0000',
                    borderRadius: '12px',
                    padding: '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '6px',
                          background: 'rgba(255, 0, 0, 0.12)',
                          color: '#e53935',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        <Youtube size={14} />
                        <span>Vídeo / Aula no YouTube</span>
                      </span>
                    </div>

                    <h4
                      className="font-display"
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        marginBottom: '0.3rem',
                      }}
                    >
                      {video.title}
                    </h4>

                    <div
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'var(--crimson)',
                        marginBottom: '0.65rem',
                      }}
                    >
                      Canal / Apresentação: {video.channelOrType}
                    </div>

                    <p
                      style={{
                        fontSize: '0.87rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '1rem',
                      }}
                    >
                      {video.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      paddingTop: '0.75rem',
                      borderTop: '1px solid var(--border-color)',
                    }}
                  >
                    <a
                      href={video.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        color: '#ffffff',
                        background: '#e53935',
                        padding: '0.45rem 0.85rem',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                      }}
                    >
                      <Play size={13} />
                      <span>Assistir no YouTube</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              ))}

              {/* Podcasts Cards */}
              {mediaSection.podcasts.map((pod, idx) => (
                <div
                  key={`pod-${idx}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderLeft: '4px solid #1db954',
                    borderRadius: '12px',
                    padding: '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '6px',
                          background: 'rgba(29, 185, 84, 0.12)',
                          color: '#1b8b42',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        <Headphones size={14} />
                        <span>Podcast Católico</span>
                      </span>
                    </div>

                    <h4
                      className="font-display"
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        marginBottom: '0.3rem',
                      }}
                    >
                      {pod.title}
                    </h4>

                    <div
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'var(--gold-primary)',
                        marginBottom: '0.65rem',
                      }}
                    >
                      Host / Programa: {pod.showOrHost}
                    </div>

                    <p
                      style={{
                        fontSize: '0.87rem',
                        color: 'var(--text-secondary)',
                        marginBottom: '1rem',
                      }}
                    >
                      {pod.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '0.45rem',
                      flexWrap: 'wrap',
                      justifyContent: 'flex-end',
                      paddingTop: '0.75rem',
                      borderTop: '1px solid var(--border-color)',
                    }}
                  >
                    <a
                      href={pod.spotifySearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: '#ffffff',
                        background: '#1db954',
                        padding: '0.4rem 0.75rem',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                    >
                      <Headphones size={13} />
                      <span>Ouvir no Spotify</span>
                      <ExternalLink size={12} />
                    </a>

                    <a
                      href={pod.appleSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        padding: '0.4rem 0.75rem',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                    >
                      <Radio size={13} />
                      <span>Apple Podcasts</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Theological Assistant */}
        <section
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '14px',
            padding: '1.6rem',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              marginBottom: '0.85rem',
            }}
          >
            <MessageSquare size={20} color="var(--gold-primary)" />
            <div>
              <h3
                className="font-display"
                style={{ fontSize: '1.15rem', fontWeight: 700 }}
              >
                Aprofundar Dúvida sobre "{currentResult.term}"
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Pergunte detalhes exegéticos, contexto histórico ou citações
                adicionais (resposta automática integrada).
              </p>
            </div>
          </div>

          {followUpMessages.length > 0 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
                marginBottom: '1.15rem',
                maxHeight: '380px',
                overflowY: 'auto',
                padding: '0.75rem',
                borderRadius: '10px',
                background: 'var(--bg-secondary)',
              }}
            >
              {followUpMessages.map((msg, i) => (
                <div
                  key={i}
                  style={{
                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '88%',
                    padding: '0.8rem 1rem',
                    borderRadius: '10px',
                    background:
                      msg.role === 'user' ? 'var(--crimson)' : 'var(--bg-card)',
                    color:
                      msg.role === 'user' ? '#ffffff' : 'var(--text-primary)',
                    border:
                      msg.role === 'assistant'
                        ? '1px solid var(--border-color)'
                        : 'none',
                    fontSize: '0.9rem',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {msg.content}
                </div>
              ))}
            </div>
          )}

          <form
            onSubmit={handleFollowUpSubmit}
            style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}
          >
            <input
              type="text"
              value={followUpInput}
              onChange={(e) => setFollowUpInput(e.target.value)}
              placeholder={`Pergunte algo específico sobre ${currentResult.term} (ex: "Qual podcast ou homilia explica melhor este ponto?")...`}
              style={{
                flex: '1 1 320px',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
              }}
            />
            <button
              type="submit"
              disabled={isAskingFollowUp}
              style={{
                padding: '0.75rem 1.25rem',
                borderRadius: '8px',
                border: 'none',
                background: 'var(--crimson)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.88rem',
                cursor: isAskingFollowUp ? 'wait' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <Send size={15} />
              <span>
                {isAskingFollowUp ? 'Consultando...' : 'Perguntar'}
              </span>
            </button>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          background: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-color)',
          padding: '1.75rem 1.5rem',
          textAlign: 'center',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <p
            className="font-display"
            style={{
              fontWeight: 700,
              color: 'var(--text-secondary)',
              marginBottom: '0.35rem',
            }}
          >
            ✠ AD MAIOREM DEI GLORIAM — VERBUM FIDEI
          </p>
          <p>
            Portal de Pesquisa Católica integrado à Sagrada Escritura, Catecismo (CIC),
            Arquivos do Vaticano (vatican.va), Patrística, Podcasts e YouTube.
          </p>
        </div>
      </footer>

      {/* Modal: Configurar Motor IA Gemini */}
      {isApiModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 100,
          }}
        >
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--gold-primary)',
              borderRadius: '14px',
              maxWidth: '500px',
              width: '100%',
              padding: '1.65rem',
              boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem',
              }}
            >
              <h3
                className="font-display"
                style={{ fontSize: '1.15rem', fontWeight: 700 }}
              >
                ⚡ Motor IA Gemini Automático
              </h3>
              <button
                onClick={() => setIsApiModalOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div
              style={{
                padding: '0.75rem 0.9rem',
                borderRadius: '8px',
                background: 'rgba(46, 125, 50, 0.14)',
                border: '1px solid rgba(46, 125, 50, 0.4)',
                color: 'var(--text-primary)',
                fontSize: '0.84rem',
                marginBottom: '1rem',
              }}
            >
              ✓ <strong>Modo Automático Ativo:</strong> O sistema já realiza
              buscas automáticas para qualquer termo católico na Bíblia,
              Catecismo, Arquivo do Vaticano, Livros, Podcasts, YouTube e #
              sem exigir chave manual.
            </div>

            <form onSubmit={handleSaveApiKey}>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: '0.35rem',
                }}
              >
                Modelo Teológico Gemini
              </label>
              <select
                value={selectedModel}
                onChange={(e) =>
                  setSelectedModel(
                    e.target.value as 'gemini-3.8-flash' | 'gemini-4-argon'
                  )
                }
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  marginBottom: '1rem',
                  fontSize: '0.88rem',
                }}
              >
                <option value="gemini-3.8-flash">
                  gemini-3.8-flash (Rápido e Equilibrado — Recomendado)
                </option>
                <option value="gemini-4-argon">
                  gemini-4-argon (Máxima Profundidade Teológica e Patrística)
                </option>
              </select>

              <label
                style={{
                  display: 'block',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: '0.35rem',
                }}
              >
                Chave Personalizada Opcional (GEMINI_API_KEY)
              </label>
              <input
                type="password"
                value={tempKeyInput}
                onChange={(e) => setTempKeyInput(e.target.value)}
                placeholder="Opcional (Deixe em branco para usar o Motor Automático)"
                style={{
                  width: '100%',
                  padding: '0.7rem 0.85rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  marginBottom: '1.25rem',
                  fontSize: '0.88rem',
                }}
              />

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '0.6rem',
                }}
              >
                <button
                  type="button"
                  onClick={() => setIsApiModalOpen(false)}
                  style={{
                    padding: '0.6rem 1rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  Fechar
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '0.6rem 1.2rem',
                    borderRadius: '8px',
                    border: 'none',
                    background: 'var(--gold-primary)',
                    color: '#fff',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Aplicar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Drawer: Estudos Salvos */}
      {isSavedDrawerOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'flex',
            justifyContent: 'flex-end',
            zIndex: 100,
          }}
        >
          <div
            style={{
              background: 'var(--bg-card)',
              width: '100%',
              maxWidth: '420px',
              height: '100%',
              padding: '1.5rem',
              overflowY: 'auto',
              borderLeft: '2px solid var(--gold-primary)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.25rem',
              }}
            >
              <h3 className="font-display" style={{ fontSize: '1.15rem' }}>
                Estudos e Termos Salvos ({savedTerms.length})
              </h3>
              <button
                onClick={() => setIsSavedDrawerOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>
            </div>

            {savedTerms.length === 0 ? (
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Nenhum estudo salvo ainda. Clique em "Salvar Estudo" em qualquer
                pesquisa para guardá-la aqui.
              </p>
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                {savedTerms.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '0.95rem',
                      borderRadius: '10px',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-secondary)',
                      cursor: 'pointer',
                    }}
                    onClick={() => {
                      setCurrentResult(item);
                      setIsSavedDrawerOpen(false);
                    }}
                  >
                    <div
                      className="font-display"
                      style={{ fontWeight: 700, fontSize: '0.98rem' }}
                    >
                      {item.term}
                    </div>
                    <div
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--crimson)',
                        marginBottom: '0.35rem',
                      }}
                    >
                      {item.latinTerm}
                    </div>
                    <p
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-secondary)',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {/* Agente de IA estilo Chatbot flutuante para localizar tópicos */}
      <CatholicChatbotAgent
        apiKey={apiKey}
        selectedModel={selectedModel}
        currentTerm={currentResult.term}
        onSelectTopic={(query, category) => {
          setSearchQuery(query);
          if (category) {
            setActiveCategory(category);
          }
          executeSearch(query);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
export default App;
