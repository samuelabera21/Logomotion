export interface GeneratedImage {
  base64: string;
  mimeType: string;
  prompt: string;
}

export type AspectRatio = '16:9' | '9:16';

export interface GeneratedVideo {
  uri: string;
}

export enum AppState {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
}