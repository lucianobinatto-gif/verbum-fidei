# ✠ Verbum Fidei — Portal de Pesquisa Teológica & Católica

Aplicação web moderna em **React + Vite + TypeScript** integrada ao SDK oficial **`@google/genai` (Interactions API)** para pesquisa de termos religiosos católicos em cinco grandes dimensões:

1. **Bíblia Sagrada Católica** (73 livros, Antigo e Novo Testamento, com versículo, citação, comentário exegético e link oficial)
2. **Catecismo da Igreja Católica (CIC)** (numeração exata dos parágrafos `CIC §`, Parte, Seção e link para o `vatican.va`)
3. **Arquivo do Vaticano & Magistério** (Concílios Ecumênicos, Denzinger, Cartas Encíclicas, Exortações Apostólicas, Bulas e Código de Direito Canônico)
4. **Livros Relacionados & Patrística** (Suma Teológica de São Tomás de Aquino, Santo Agostinho, Doutores da Igreja e obras clássicas, indicando exatamente em qual livro/parte/questão encontrar)
5. **Multimídia Católica (Podcasts, YouTube & Hashtags #)**:
   - **Podcasts Católicos**: Episódios e links diretos para ouvir no **Spotify** e na **Apple Podcasts** (Pe. Paulo Ricardo, SantoFlow, Pe. Mike Schmitz, Canção Nova).
   - **YouTube**: Aulas teológicas, catequeses e homilias com busca direcionada (Pe. Paulo Ricardo, Frei Gilson, Canção Nova, Vatican News).
   - **Hashtags (#) Oficiais**: Conjunto de hashtags geradas para o tema para busca rápida nas redes sociais e botão de **"Copiar Todas as #"**.
   - **Lançador de 1 Clique**: Botões rápidos para abrir as pesquisas no YouTube e Spotify com filtros otimizados.

---

## Como Executar

### Opção 1: Execução Imediata no Navegador (Sem dependências externas)
1. Dê dois cliques em [`iniciar-servidor.bat`](./iniciar-servidor.bat) **ou** abra diretamente o arquivo [`abrir-direto.html`](./abrir-direto.html) no navegador.

### Opção 2: Ambiente Completo de Desenvolvimento (React + Vite + TypeScript)
Caso tenha o [Node.js](https://nodejs.org/) instalado:
```bash
npm install
npm run dev
```

---

## Motor IA Gemini Automático
- O sistema já funciona no **Modo Automático**, sintetizando referências bíblicas, do catecismo, pontifícias, patrísticas, podcasts e vídeos do YouTube para qualquer palavra-chave pesquisada.
- Se desejar usar sua própria chave do Google AI Studio, clique em **"⚡ IA Gemini"** no topo direito.
