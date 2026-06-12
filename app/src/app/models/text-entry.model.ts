export type TextEntryKind = 'annotation' | 'remark';

export interface TextEntry {
  id: string;
  text: string;
  createdAt: string;
}

export interface TextEntryRequest {
  text: string;
  createdAt?: string;
}
