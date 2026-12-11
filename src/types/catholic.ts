export type SourceCategory =
  | 'todos'
  | 'biblia'
  | 'catecismo'
  | 'vaticano'
  | 'livros'
  | 'multimidia';

export interface BibleReference {
  reference: string;
  book: string;
  testament: 'Antigo Testamento' | 'Novo Testamento';
  quote: string;
  commentary: string;
  externalUrl: string;
}

export interface CatechismReference {
  paragraphs: string;
  part: string;
  section: string;
  quote: string;
  explanation: string;
  externalUrl: string;
}

export interface VaticanDocumentReference {
  title: string;
  documentType: string;
  authorOrPope: string;
  year: string;
  sectionOrCanon: string;
  excerpt: string;
  externalUrl: string;
}

export interface BookReference {
  title: string;
  author: string;
  era: string;
  whereToFind: string;
  relevance: string;
  searchUrl: string;
}

export interface PodcastReference {
  title: string;
  showOrHost: string;
  description: string;
  spotifySearchUrl: string;
  appleSearchUrl: string;
}

export interface YouTubeReference {
  title: string;
  channelOrType: string;
  description: string;
  searchUrl: string;
  suggestedQuery: string;
}

export interface MediaSection {
  hashtags: string[];
  podcasts: PodcastReference[];
  youtubeVideos: YouTubeReference[];
}

export interface CatholicSearchResult {
  term: string;
  latinTerm: string;
  etymology: string;
  summary: string;
  relatedTerms: string[];
  bibleReferences: BibleReference[];
  catechismReferences: CatechismReference[];
  vaticanArchiveReferences: VaticanDocumentReference[];
  bookReferences: BookReference[];
  mediaSection: MediaSection;
  interactionId?: string;
  generatedByAI?: boolean;
}

export interface FollowUpMessage {
  role: 'user' | 'assistant';
  content: string;
}
