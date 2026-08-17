import { BadgeDollarSign } from 'lucide-react';

import type { ModuleCardData, ModuleId } from '@/types/course';

export interface ModuleGroup {
  id: 'community';
  eyebrow: string;
  title: string;
  description: string;
  moduleIds: readonly ModuleId[];
}

export const NAV_LABELS: Record<ModuleId, string> = {
  'ai-group': 'Code RISE',
};

export const MODULE_CARDS: ModuleCardData[] = [
  {
    id: 'ai-group',
    title: 'Code RISE',
    desc: '看懂Code RISE优势、CR额度、动态倍率、月末清空、团内转让、安全规则和入团方式。',
    icon: BadgeDollarSign,
    color: 'orange',
  },
];

export const MODULE_GROUPS: readonly ModuleGroup[] = [
  {
    id: 'community',
    eyebrow: '01 · Code RISE',
    title: '先看清优势与规则',
    description: '看清额度、倍率、周期、转让和使用边界；确认适合后，再按页面联系方式申请入团。',
    moduleIds: ['ai-group'],
  },
];
