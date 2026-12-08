export type Polarity = 'buff' | 'nerf' | 'rework' | 'new';

export type PatchCategoryId =
  | 'active-skills'
  | 'support-gems'
  | 'ascendancies'
  | 'builds-mechanics'
  | 'uniques-gear';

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
  | 'Equipment';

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
