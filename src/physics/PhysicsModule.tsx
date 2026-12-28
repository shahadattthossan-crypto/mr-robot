import React from 'react';
import { SubjectStudyWorkspace } from '../engine/components/SubjectStudyWorkspace';
import type { StudySubjectId, StudyTheme } from '../engine/types';
import { PHYSICS_CHAPTERS, PHYSICS_TYPES } from './data';
import {
  getPhysicsDeckForType,
  getPhysicsSmartPatternsForType,
  getPhysicsUniqueCountForType,
} from './generators';

interface PhysicsModuleProps {
  initialChapterId?: string | null;
  initialFocusTypeId?: number | null;
  theme: StudyTheme;
  onToggleTheme: () => void;
  onSetTheme: (theme: StudyTheme) => void;
  onSwitchSubject: (subject: StudySubjectId) => void;
  onNavigateToSubjectType?: (subject: StudySubjectId, chapterId: string, typeId: number) => void;
  onOpenHub: () => void;
}

export const PhysicsModule: React.FC<PhysicsModuleProps> = ({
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
      subject="physics"
      storagePrefix="varsity_phy_v1"
      brandLabel="ভার্সিটি পদার্থবিজ্ঞান 'A' ইউনিট"
      emptyStateTitle="Physics মডেল ও ইঞ্জিন প্রস্তুত — নতুন অধ্যায় প্লাগ-অ্যান্ড-প্লে করার জন্য রেডি"
      emptyStateSubtitle="JnU, JU, RU, GST, SUST ও CU-এর ক্যালকুলেটর-ছাড়া স্ট্যান্ডার্ডে নতুন অধ্যায় যুক্ত করলেই সূত্র গ্রিড, ৩৭.৫s ইউনিক ডেক, ৩-ধাপের স্মার্ট প্র্যাকটিস এবং ১–৩ বিষয়ের সমন্বিত মক টেস্ট স্বয়ংক্রিয়ভাবে চালু হয়ে যাবে।"
      chapters={PHYSICS_CHAPTERS}
      types={PHYSICS_TYPES}
      initialChapterId={initialChapterId}
      initialFocusTypeId={initialFocusTypeId}
      getDeckForType={getPhysicsDeckForType}
      getUniqueCountForType={getPhysicsUniqueCountForType}
      getSmartPatternsForType={getPhysicsSmartPatternsForType}
      theme={theme}
      onToggleTheme={onToggleTheme}
      onSetTheme={onSetTheme}
      onSwitchSubject={onSwitchSubject}
      onNavigateToSubjectType={onNavigateToSubjectType}
      onOpenHub={onOpenHub}
    />
  );
};

export default PhysicsModule;
