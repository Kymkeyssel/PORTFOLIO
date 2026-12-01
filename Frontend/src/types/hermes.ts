export type MessageRole = 'user' | 'assistant' | 'system';

export interface HermesAction {
  type: 'navigate_tab' | 'navigate_domain' | 'contact_form' | 'download_cv';
  payload?: string; // e.g. tabId ('home' | 'about' | 'profiles' | 'contact') or domainId
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  suggestions?: string[];
  action?: HermesAction;
  attachment?: {
    filename: string;
    mimeType: string;
    content: string;
    encoding?: 'base64';
  };
}

export interface HermesState {
  isOpen: boolean;
  messages: Message[];
  isTyping: boolean;
  error: string | null;
}
