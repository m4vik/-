import type {
  BuildArchetypeId,
  FarmFocusId,
  FarmingStrategyEntry,
  MetaPivotKind,
  MetaShiftPivotEntry,
  MetaTargetGroup,
  MetaTargetNerfEntry,
  PatchCategoryId,
  PatchChangeEntry,
  Polarity,
} from '../types/patch';

export interface PatchFilterState {
  category: PatchCategoryId | 'all';
  polarity: Polarity | 'all';
  build: BuildArchetypeId | 'all';
  query: string;
}

export interface PatchStats {
  total: number;
  buffs: number;
  nerfs: number;
  reworks: number;
  newItems: number;
  byCategory: Record<PatchCategoryId, number>;
}

export function filterPatchEntries(
  entries: PatchChangeEntry[],
  filters: PatchFilterState,
): PatchChangeEntry[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return entries.filter((entry) => {
    if (filters.category !== 'all' && entry.category !== filters.category) {
      return false;
    }
    if (filters.polarity !== 'all' && entry.polarity !== filters.polarity) {
      return false;
    }
    if (filters.build !== 'all' && !entry.builds.includes(filters.build)) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = [
        entry.name,
        entry.ruTitle,
        entry.subgroup,
        entry.summaryRu,
        entry.buildImpactRu,
        entry.beforeAfter ?? '',
        entry.rawText,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function computePatchStats(entries: PatchChangeEntry[]): PatchStats {
  const byCategory: Record<PatchCategoryId, number> = {
    'classes-ascendancies': 0,
    'combat-skills': 0,
    'spells-minions': 0,
    'support-gems': 0,
    'mechanics-tree': 0,
    'items-uniques': 0,
    'campaign-endgame': 0,
  };

  let buffs = 0;
  let nerfs = 0;
  let reworks = 0;
  let newItems = 0;

  for (const entry of entries) {
    byCategory[entry.category] += 1;
    if (entry.polarity === 'buff') buffs += 1;
    else if (entry.polarity === 'nerf') nerfs += 1;
    else if (entry.polarity === 'rework') reworks += 1;
    else if (entry.polarity === 'new') newItems += 1;
  }

  return {
    total: entries.length,
    buffs,
    nerfs,
    reworks,
    newItems,
    byCategory,
  };
}

export interface BuildBreakdown {
  buffs: PatchChangeEntry[];
  nerfs: PatchChangeEntry[];
  reworks: PatchChangeEntry[];
  newItems: PatchChangeEntry[];
  total: number;
}

export function getBuildArchetypeBreakdown(
  entries: PatchChangeEntry[],
  buildId: BuildArchetypeId,
): BuildBreakdown {
  const matching = entries.filter((e) => e.builds.includes(buildId));
  return {
    buffs: matching.filter((e) => e.polarity === 'buff'),
    nerfs: matching.filter((e) => e.polarity === 'nerf'),
    reworks: matching.filter((e) => e.polarity === 'rework'),
    newItems: matching.filter((e) => e.polarity === 'new'),
    total: matching.length,
  };
}

export interface FarmFilterState {
  focus: FarmFocusId | 'all';
  polarity: Polarity | 'all';
  query: string;
}

export function filterFarmingStrategies(
  strategies: FarmingStrategyEntry[],
  filters: FarmFilterState,
): FarmingStrategyEntry[] {
  const q = filters.query.trim().toLowerCase();

  return strategies.filter((item) => {
    if (filters.focus !== 'all' && item.focus !== filters.focus) {
      return false;
    }
    if (filters.polarity !== 'all' && item.polarity !== filters.polarity) {
      return false;
    }
    if (q.length > 0) {
      const haystack = [
        item.titleRu,
        item.subtitleEn,
        item.focusLabelRu,
        item.lootTypeRu,
        item.keyChangeBadge,
        item.patchSummaryRu,
        item.strategyAdviceRu,
        item.atlasSetupRu,
        item.riskOrCaveatRu ?? '',
        item.rawLines.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

export function filterMetaTargetNerfs(
  entries: MetaTargetNerfEntry[],
  filters: { group: MetaTargetGroup | 'all'; query: string },
): MetaTargetNerfEntry[] {
  const q = filters.query.trim().toLowerCase();
  return entries.filter((entry) => {
    if (filters.group !== 'all' && entry.group !== filters.group) {
      return false;
    }
    if (q.length > 0) {
      const haystack = [
        entry.name,
        entry.ruTitle,
        entry.groupLabelRu,
        entry.era055ContextRu,
        entry.nerfIn100Ru,
        entry.replacementOrFixRu,
        entry.relatedEntities.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

export function filterMetaShiftPivots(
  entries: MetaShiftPivotEntry[],
  filters: { kind: MetaPivotKind | 'all'; query: string },
): MetaShiftPivotEntry[] {
  const q = filters.query.trim().toLowerCase();
  return entries.filter((entry) => {
    if (filters.kind !== 'all' && entry.kind !== filters.kind) {
      return false;
    }
    if (q.length > 0) {
      const haystack = [
        entry.titleRu,
        entry.subtitleEn,
        entry.kindLabelRu,
        entry.migratesFromRu,
        entry.whyStrongIn100Ru,
        entry.coreMechanicsRu,
        entry.keyEntities.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });
}
