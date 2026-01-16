
export enum AppState {
  IDLE = 'IDLE',
  LISTENING = 'LISTENING',
  TRANSLATING = 'TRANSLATING',
  PLAYING = 'PLAYING',
  COMPLETED = 'COMPLETED'
}

export interface LanguageOption {
  code: string;
  name: string;
  voice: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en-US', name: 'English', voice: 'Kore' },
  { code: 'zh-TW', name: 'Traditional Chinese', voice: 'Puck' },
  { code: 'ja-JP', name: 'Japanese', voice: 'Kore' },
  { code: 'ko-KR', name: 'Korean', voice: 'Fenrir' },
  { code: 'fr-FR', name: 'French', voice: 'Charon' },
  { code: 'de-DE', name: 'German', voice: 'Puck' }
];
