export type Polarity = 'buff' | 'nerf' | 'rework' | 'new';

export type PatchCategoryId =
  | 'classes-ascendancies'
  | 'combat-skills'
  | 'spells-minions'
  | 'support-gems'
  | 'mechanics-tree'
  | 'items-uniques'
  | 'campaign-endgame';

export type SkillSubgroup =
  | 'Bow'
  | 'Crossbow'
  | 'Elemental'
  | 'Mace'
  | 'Occult'
  | 'Primal'
  | 'Spear'
  | 'Quarterstaff'
  | 'Kalguuran'
  | 'Spirit'
  | 'Support'
  | 'Lineage Support'
  | 'Ascendancy'
  | 'New Class'
  | 'Keystone'
  | 'Mechanic'
  | 'Unique'
  | 'Equipment'
  | 'Campaign'
  | 'Endgame'
  | 'League'
  | 'Monsters';

export type BuildArchetypeId =
  | 'crit-builds'
  | 'bow-spear'
  | 'crossbow-grenade'
  | 'elemental-caster'
  | 'chaos-dot'
  | 'melee-slam'
  | 'minion-totem'
  | 'bleed-poison'
  | 'duelist-shadow';

export interface Poe2EntityRef {
  name: string;
  ruName?: string;
  kind: 'skill' | 'support' | 'ascendancy' | 'unique' | 'keystone' | 'class';
  note?: string;
}

export interface PatchCategoryMeta {
  id: PatchCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  highlights: string;
}

export interface PatchChangeEntry {
  id: string;
  name: string;
  ruTitle: string;
  category: PatchCategoryId;
  subgroup: SkillSubgroup;
  polarity: Polarity;
  builds: BuildArchetypeId[];
  summaryRu: string;
  beforeAfter?: string;
  buildImpactRu: string;
  rawText: string;
  poe2dbName?: string;
  entityKind: Poe2EntityRef['kind'];
  relatedEntities?: string[];
}

export interface BuildArchetypeMeta {
  id: BuildArchetypeId;
  nameRu: string;
  nameEn: string;
  verdictPolarity: Polarity;
  headlineRu: string;
  takeawayRu: string;
  featuredGems: string[];
}

export type FarmFocusId =
  | 'atlas-bosses'
  | 'league-mechanics'
  | 'crafting-currency'
  | 'league-conquerors';

export interface FarmingStrategyEntry {
  id: string;
  titleRu: string;
  subtitleEn: string;
  focus: FarmFocusId;
  focusLabelRu: string;
  polarity: Polarity;
  lootTypeRu: string;
  keyChangeBadge: string;
  metaComparison055Ru?: string;
  patchSummaryRu: string;
  strategyAdviceRu: string;
  atlasSetupRu: string;
  riskOrCaveatRu?: string;
  relatedEntities?: string[];
  rawLines: string[];
}

export type MetaTargetGroup = 'items' | 'builds';

export interface MetaTargetNerfEntry {
  id: string;
  name: string;
  ruTitle: string;
  group: MetaTargetGroup;
  groupLabelRu: string;
  severityLabelRu: string;
  era055ContextRu: string;
  nerfIn100Ru: string;
  replacementOrFixRu: string;
  relatedEntities: string[];
  linkedBuildId?: BuildArchetypeId;
}

export type MetaPivotKind = 'new-class' | 'replacement' | 'buffed-meta';

export interface MetaShiftPivotEntry {
  id: string;
  titleRu: string;
  subtitleEn: string;
  kind: MetaPivotKind;
  kindLabelRu: string;
  migratesFromRu: string;
  whyStrongIn100Ru: string;
  coreMechanicsRu: string;
  keyEntities: string[];
  linkedBuildId?: BuildArchetypeId;
}
