import type { ModuleEnhancement, ModuleEnhancementBlock, ModuleId } from '@/types/course';

import { aiGroupEnhancement } from './aiGroup';

const hydrateBlockMeta = (enhancement: ModuleEnhancement): ModuleEnhancementBlock[] =>
  enhancement.blocks.map((block) => ({
    ...block,
    updatedAt: block.updatedAt ?? enhancement.lastVerifiedOn,
    sources: block.sources ?? enhancement.sources,
  }));

const hydrateEnhancement = (enhancement: ModuleEnhancement): ModuleEnhancement => ({
  ...enhancement,
  blocks: hydrateBlockMeta(enhancement),
});

const BASE_ENHANCEMENTS: Record<ModuleId, ModuleEnhancement> = {
  'ai-group': aiGroupEnhancement,
};

export const MODULE_ENHANCEMENTS: Record<ModuleId, ModuleEnhancement> = {
  'ai-group': hydrateEnhancement(BASE_ENHANCEMENTS['ai-group']),
};
