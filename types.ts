export enum VocabType {
  ACTIVE = 'Active',
  PASSIVE = 'Passive'
}

export interface Phrase {
  text: string;
  meaning: string;
}

export interface VocabEntry {
  id: string;
  word: string;
  definition: string;
  type: VocabType;
  reason: string;
  phrases: Phrase[];
  note: string;
  createdAt: number;
}

export type NewVocabEntry = Omit<VocabEntry, 'id' | 'createdAt'>;