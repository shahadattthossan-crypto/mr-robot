import React from 'react';
import { SubjectStudyWorkspace } from '../engine/components/SubjectStudyWorkspace';
import type { StudySubjectId, StudyTheme } from '../engine/types';
import { CHEMISTRY_CHAPTERS, CHEMISTRY_TYPES } from './data';
import {
  getChemistryDeckForType,
  getChemistrySmartPatternsForType,
  getChemistryUniqueCountForType,
} from './generators';

interface ChemistryModuleProps {
  initialChapterId?: string | null;
  initialFocusTypeId?: number | null;
  theme: StudyTheme;
  onToggleTheme: () => void;
  onSetTheme: (theme: StudyTheme) => void;
  onSwitchSubject: (subject: StudySubjectId) => void;
  onNavigateToSubjectType?: (subject: StudySubjectId, chapterId: string, typeId: number) => void;
  onOpenHub: () => void;
}

export const ChemistryModule: React.FC<ChemistryModuleProps> = ({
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
      subject="chemistry"
      storagePrefix="varsity_chem_v1"
      brandLabel="ভার্সিটি রসায়ন 'A' ইউনিট"
      emptyStateTitle="Chemistry মডেল ও ইঞ্জিন প্রস্তুত — নতুন অধ্যায় প্লাগ-অ্যান্ড-প্লে করার জন্য রেডি"
      emptyStateSubtitle="JnU, JU, RU, GST, SUST ও CU মানদণ্ডে নতুন অধ্যায় যুক্ত করলেই দ্রুত সলভ কার্ড, ৩৭.৫s প্র্যাকটিস, ৩-ধাপের স্মার্ট প্র্যাকটিস ও মক টেস্ট চালু হয়ে যাবে।"
      chapters={CHEMISTRY_CHAPTERS}
      types={CHEMISTRY_TYPES}
      initialChapterId={initialChapterId}
      initialFocusTypeId={initialFocusTypeId}
      getDeckForType={getChemistryDeckForType}
      getUniqueCountForType={getChemistryUniqueCountForType}
      getSmartPatternsForType={getChemistrySmartPatternsForType}
      theme={theme}
      onToggleTheme={onToggleTheme}
      onSetTheme={onSetTheme}
      onSwitchSubject={onSwitchSubject}
      onNavigateToSubjectType={onNavigateToSubjectType}
      onOpenHub={onOpenHub}
    />
  );
};

export default ChemistryModule;
