import React from 'react';
import { SubjectStudyWorkspace } from '../engine/components/SubjectStudyWorkspace';
import type { StudySubjectId, StudyTheme } from '../engine/types';
import { MATH_CHAPTERS, MATH_TYPES } from './data';
import {
  getMathDeckForType,
  getMathSmartPatternsForType,
  getMathUniqueCountForType,
} from './generators';

interface MathModuleProps {
  initialChapterId?: string | null;
  initialFocusTypeId?: number | null;
  theme: StudyTheme;
  onToggleTheme: () => void;
  onSetTheme: (theme: StudyTheme) => void;
  onSwitchSubject: (subject: StudySubjectId) => void;
  onNavigateToSubjectType?: (subject: StudySubjectId, chapterId: string, typeId: number) => void;
  onOpenHub: () => void;
}

export const MathModule: React.FC<MathModuleProps> = ({
  initialChapterId,
  initialFocusTypeId,
  theme,
  onToggleTheme,
  onSetTheme,
  onSwitchSubject,
  onNavigateToSubjectType,
  onOpenHub,
}) => {
  return (
    <SubjectStudyWorkspace
      subject="math"
      storagePrefix="varsity_math_v1"
      brandLabel="ভার্সিটি উচ্চতর গণিত 'A' ইউনিট"
      emptyStateTitle="Higher Math মডেল ও ইঞ্জিন প্রস্তুত — নতুন অধ্যায় প্লাগ-অ্যান্ড-প্লে করার জন্য রেডি"
      emptyStateSubtitle="JnU, JU, RU, GST, SUST ও CU-এর ক্যালকুলেটর-ছাড়া স্ট্যান্ডার্ডে নতুন গণিত অধ্যায় যুক্ত করলেই KaTeX সূত্র গ্রিড, ৩৭.৫s ইউনিক ডেক, ৩-ধাপের স্মার্ট প্র্যাকটিস এবং ১–৩ বিষয়ের সমন্বিত মক টেস্ট স্বয়ংক্রিয়ভাবে চালু হয়ে যাবে।"
      chapters={MATH_CHAPTERS}
      types={MATH_TYPES}
      initialChapterId={initialChapterId}
      initialFocusTypeId={initialFocusTypeId}
      getDeckForType={getMathDeckForType}
      getUniqueCountForType={getMathUniqueCountForType}
      getSmartPatternsForType={getMathSmartPatternsForType}
      theme={theme}
      onToggleTheme={onToggleTheme}
      onSetTheme={onSetTheme}
      onSwitchSubject={onSwitchSubject}
      onNavigateToSubjectType={onNavigateToSubjectType}
      onOpenHub={onOpenHub}
    />
  );
};

export default MathModule;
