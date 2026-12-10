import {
  GLOSSARY_CATEGORIES,
  GLOSSARY_ENTRIES,
  findMatchingEntryIds,
} from './glossary-entries.mjs';

export type GlossaryCategoryId = 'arquitetura' | 'estatistica' | 'inferencia' | 'papers';

export interface GlossaryEntry {
  id: string;
  term: string;
  alsoKnownAs?: string;
  category: GlossaryCategoryId;
  aliases: string[];
  caseSensitive?: boolean;
  shortDefinition: string;
  explanation: string;
  trap?: string;
  checkpointId?: string;
}

export const CATEGORIES = GLOSSARY_CATEGORIES as ReadonlyArray<{
  id: GlossaryCategoryId;
  label: string;
}>;

export const ENTRIES = GLOSSARY_ENTRIES as GlossaryEntry[];

export { findMatchingEntryIds };
