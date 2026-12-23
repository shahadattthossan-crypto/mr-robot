import type { ChapterId, ChapterMeta, MasterType, QuizQuestion, TrackId } from '../types/chemistry';
import { AGRI_CHAPTERS, getChaptersForTrack, VARSITY_CHAPTERS } from './chapters';
import { VARSITY_QUALITATIVE_QUESTIONS } from './questions_qualitative';
import { VARSITY_PERIODIC_QUESTIONS } from './questions_periodic';
import { AGRI_QUESTIONS } from './agri_data';

export { AGRI_CHAPTERS, getChaptersForTrack, VARSITY_CHAPTERS };

export const ALL_CHEMISTRY_CHAPTERS: ChapterMeta[] = [
  ...VARSITY_CHAPTERS,
  ...AGRI_CHAPTERS,
];

export const ALL_CHAPTERS: ChapterMeta[] = [...ALL_CHEMISTRY_CHAPTERS];

export const ALL_MASTER_TYPES: MasterType[] = ALL_CHEMISTRY_CHAPTERS.flatMap((c) => c.types);

export const ALL_CHEMISTRY_STATIC_QUESTIONS: QuizQuestion[] = [
  ...VARSITY_QUALITATIVE_QUESTIONS,
  ...VARSITY_PERIODIC_QUESTIONS,
  ...AGRI_QUESTIONS,
];

export const ALL_STATIC_QUESTIONS: QuizQuestion[] = [...ALL_CHEMISTRY_STATIC_QUESTIONS];

const QUESTIONS_BY_TYPE: Record<string, QuizQuestion[]> = ALL_STATIC_QUESTIONS.reduce(
  (acc, q) => {
    if (!acc[q.typeId]) acc[q.typeId] = [];
    acc[q.typeId].push(q);
    return acc;
  },
  {} as Record<string, QuizQuestion[]>
);

export function getStaticQuestionsForType(typeId: string): QuizQuestion[] {
  return QUESTIONS_BY_TYPE[typeId] ?? [];
}

export function getChapterForTrack(trackId: TrackId, chapterId: ChapterId): ChapterMeta {
  const list = getChaptersForTrack(trackId);
  return list.find((c) => c.id === chapterId) ?? list[0];
}

export function getTrackStats(trackId: TrackId) {
  const chapters = getChaptersForTrack(trackId);
  const readyChapters = chapters.filter((c) => c.status === 'ready');
  const emptyChapters = chapters.filter((c) => c.status === 'empty');
  const types = readyChapters.flatMap((c) => c.types);
  const mostImpTypes = types.filter((t) => t.importance === 'most');
  const dynamicTypes = types.filter((t) => t.hasDynamicGenerator);
  const staticMcqs = ALL_CHEMISTRY_STATIC_QUESTIONS.filter((q) => q.trackId === trackId);

  return {
    readyChapterCount: readyChapters.length,
    emptyChapterCount: emptyChapters.length,
    totalTypes: types.length,
    mostImpCount: mostImpTypes.length,
    dynamicCount: dynamicTypes.length,
    staticMcqCount: staticMcqs.length,
  };
}
