import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Flame,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { META_SHIFT_PIVOTS, META_TARGET_NERFS } from '../data/metaTransition';
import { BUILD_ARCHETYPES, PATCH_CHANGES } from '../data/patchChanges';
import type {
  BuildArchetypeId,
  MetaPivotKind,
  MetaTargetGroup,
  Polarity,
} from '../types/patch';
import {
  filterMetaShiftPivots,
  filterMetaTargetNerfs,
  getBuildArchetypeBreakdown,
} from '../utils/patchAnalyzer';
import { EntityRichText, Poe2DbEntityLink } from './Poe2DbEntityLink';

interface BuildsMetaViewProps {
  onSelectBuild: (buildId: BuildArchetypeId) => void;
}

const VERDICT_STYLES: Record<
  Polarity,
  { label: string; colorClass: string; icon: typeof TrendingUp }
> = {
  buff: {
    label: 'Мета-бафф',
    colorClass: 'text-[#34D399] border-[#34D399]/30 bg-[#34D399]/10',
    icon: TrendingUp,
  },
  nerf: {
    label: 'Мета-нерф',
    colorClass: 'text-[#F87171] border-[#F87171]/30 bg-[#F87171]/10',
    icon: TrendingDown,
  },
  rework: {
    label: 'Переработка',
    colorClass: 'text-[#FBBF24] border-[#FBBF24]/30 bg-[#FBBF24]/10',
    icon: RefreshCw,
  },
  new: {
    label: 'Новые классы',
    colorClass: 'text-[#60A5FA] border-[#60A5FA]/30 bg-[#60A5FA]/10',
    icon: Flame,
  },
};

const PIVOT_KIND_BADGE: Record<MetaPivotKind, string> = {
  'new-class': 'text-[#60A5FA] border-[#60A5FA]/30 bg-[#60A5FA]/10',
  replacement: 'text-[#34D399] border-[#34D399]/30 bg-[#34D399]/10',
  'buffed-meta': 'text-[#FBBF24] border-[#FBBF24]/30 bg-[#FBBF24]/10',
};

export function BuildsMetaView({ onSelectBuild }: BuildsMetaViewProps) {
  const [nerfGroup, setNerfGroup] = useState<MetaTargetGroup | 'all'>('all');
  const [nerfQuery, setNerfQuery] = useState('');
  const [pivotKind, setPivotKind] = useState<MetaPivotKind | 'all'>('all');

  const filteredNerfs = filterMetaTargetNerfs(META_TARGET_NERFS, {
    group: nerfGroup,
    query: nerfQuery,
  });

  const filteredPivots = filterMetaShiftPivots(META_SHIFT_PIVOTS, {
    kind: pivotKind,
    query: '',
  });

  const kpiCards = [
    {
      label: 'Чарм Кота (Rite of Passage)',
      value: '100% → 30%',
      detail: 'Крит урезан в 3.3×, Skill Speed 30%→10%, MS 15%→5%; Pragmatism переделан',
      tone: 'text-[#F87171]',
    },
    {
      label: 'Древо и Самоцветы',
      value: '63 сокета',
      detail: 'Шанс крита удалён с дерева и джевелов; Adorned Rare 75%→29%, радиус -30%',
      tone: 'text-[#FBBF24]',
    },
    {
      label: 'Новые ветки и Мета',
      value: '2 класса · 52 скилла',
      detail: 'Дуэлянт (мечи), Тень (кинжалы/ловушки), Decay DoT, Арбалеты и Bleed 30%/с',
      tone: 'text-[#60A5FA]',
    },
    {
      label: 'Прямые баффы 1.0.0',
      value: '×2 Bleed · 6 слотов',
      detail: 'Poison 4с + Necrotic Poison, Exposure -30%, без-КД чары и быстрые 2H Булавы',
      tone: 'text-[#34D399]',
    },
  ];

  return (
    <div className="mx-auto max-w-[1280px] space-y-12 px-4 py-8 sm:px-6">
      {/* Header & Summary Strip */}
      <section className="border-b border-[#25211B] pb-7">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#C89B3C]">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Мета-анализ: лиги 0.5 (Runes of Aldur) и 0.5.5 (Forbidden Rites) → 1.0.0</span>
        </div>
        <h2 className="mt-1.5 font-display text-3xl font-bold text-[#F6F0E4] sm:text-4xl [text-wrap:balance]">
          Таргет-нерфы 0.5 / 0.5.5, сдвиг меты и новые билды
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#A59D8E]">
          Полный разбор по патчноуту #683 и PoE2DB: какие культовые предметы (Чарм Кота, Headhunter,
          руны Aldur, The Adorned, Sacred Flame, Rathpith) и билды 0.5.5 попали под точечные нерфы,
          и на что пересаживаться в Conquerors of Wraeclast.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {kpiCards.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-lg border border-[#26221C] bg-[#111318] p-3.5 sm:p-4"
            >
              <span className="block text-xs font-medium text-[#A59D8E]">{kpi.label}</span>
              <span
                className={`mt-1.5 block font-mono text-lg sm:text-xl font-semibold tabular-nums ${kpi.tone}`}
              >
                {kpi.value}
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#8C8477]">{kpi.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 1: Target Nerfs of 0.5 / 0.5.5 Items & Builds */}
      <section aria-labelledby="target-nerfs-heading">
        <div className="flex flex-col justify-between gap-4 border-b border-[#25211B] pb-4 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#F87171]">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Прицельные удары по доминантам прошлых лиг</span>
            </div>
            <h3
              id="target-nerfs-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F3ECE0] sm:text-3xl"
            >
              Что понерфили из 0.5 и 0.5.5 (предметы и билды)
            </h3>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative sm:w-64">
              <label htmlFor="meta-nerf-search" className="sr-only">
                Поиск по таргет-нерфам 0.5.5
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8E8678]"
                aria-hidden="true"
              />
              <input
                id="meta-nerf-search"
                type="search"
                value={nerfQuery}
                onChange={(e) => setNerfQuery(e.target.value)}
                placeholder="Кот, ХХ, Гемлинг, Спектры..."
                className="w-full rounded-md border border-[#322C24] bg-[#0B0C10] py-2 pl-8 pr-3 text-xs text-[#F3ECE0] placeholder:text-[#766E61] focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
              />
            </div>

            <div
              role="tablist"
              aria-label="Фильтр таргет-нерфов"
              className="flex items-center gap-1 rounded-lg border border-[#221F1A] bg-[#0B0C10] p-1"
            >
              {(
                [
                  { id: 'all', label: `Все (${META_TARGET_NERFS.length})` },
                  { id: 'items', label: 'Предметы и Чармы' },
                  { id: 'builds', label: 'Билды и Классы' },
                ] as Array<{ id: MetaTargetGroup | 'all'; label: string }>
              ).map((tab) => {
                const active = nerfGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setNerfGroup(tab.id)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#212530] text-[#F1CF83]'
                        : 'text-[#9E9586] hover:text-[#EAE3D5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filteredNerfs.length === 0 ? (
          <div className="mt-5 rounded-lg border border-[#26221C] bg-[#111318] p-8 text-center">
            <p className="text-sm text-[#9E9586]">
              По запросу ничего не найдено среди таргет-нерфов 0.5 / 0.5.5.
            </p>
            <button
              type="button"
              onClick={() => {
                setNerfGroup('all');
                setNerfQuery('');
              }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[#C89B3C]/60 bg-[#C89B3C]/15 px-3 py-1.5 text-xs font-semibold text-[#F1CF83] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Сбросить фильтр</span>
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredNerfs.map((item) => (
              <article
                key={item.id}
                data-testid="meta-target-nerf-card"
                className="flex flex-col justify-between rounded-lg border border-[#26221C] bg-[#111318] p-5 transition-colors hover:border-[#41382A]"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <span className="text-xs text-[#8E8678]">{item.groupLabelRu}</span>
                      <h4 className="mt-1 font-display text-lg font-bold leading-snug text-[#F3ECE0]">
                        {item.ruTitle}
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded border border-[#F87171]/30 bg-[#F87171]/10 px-2 py-0.5 text-xs font-semibold text-[#F87171] whitespace-nowrap shrink-0">
                      <TrendingDown className="h-3 w-3" aria-hidden="true" />
                      <span>{item.severityLabelRu}</span>
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
                    <div className="rounded bg-[#0B0C10] px-3 py-2.5 text-[#BDB5A6]">
                      <span className="font-semibold text-[#E5D3AF]">В 0.5 / 0.5.5: </span>
                      <EntityRichText text={item.era055ContextRu} />
                    </div>
                    <p className="text-[#E6DFD3]">
                      <span className="font-semibold text-[#F87171]">В 1.0.0: </span>
                      <EntityRichText text={item.nerfIn100Ru} />
                    </p>
                    <p className="border-t border-[#1F1C17] pt-2.5 text-[#CFC6B6]">
                      <span className="font-semibold text-[#34D399]">Чем заменить / адаптация: </span>
                      <EntityRichText text={item.replacementOrFixRu} />
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1C17] pt-3 text-xs">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="text-[#8E8678]">PoE2DB:</span>
                    {item.relatedEntities.slice(0, 4).map((ent) => (
                      <Poe2DbEntityLink key={ent} name={ent} />
                    ))}
                  </div>
                  {item.linkedBuildId && (
                    <button
                      type="button"
                      onClick={() => onSelectBuild(item.linkedBuildId!)}
                      className="inline-flex items-center gap-1 font-semibold text-[#E0B45A] hover:text-[#F6D58E] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Правки в патче</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Where the 1.0.0 Meta Is Moving */}
      <section aria-labelledby="meta-pivots-heading">
        <div className="flex flex-col justify-between gap-4 border-b border-[#25211B] pb-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium text-[#34D399]">
              Новые лидеры ладдера и прямые пересадки после нерфов
            </p>
            <h3
              id="meta-pivots-heading"
              className="mt-1 font-display text-2xl font-bold text-[#F3ECE0] sm:text-3xl"
            >
              Куда двигается мета 1.0.0: возможные билды и замены
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Фильтр направлений новой меты"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#221F1A] bg-[#0B0C10] p-1"
          >
            {(
              [
                { id: 'all', label: `Все (${META_SHIFT_PIVOTS.length})` },
                { id: 'new-class', label: 'Новые классы' },
                { id: 'replacement', label: 'Прямые замены 0.5.5' },
                { id: 'buffed-meta', label: 'Усиленные механики' },
              ] as Array<{ id: MetaPivotKind | 'all'; label: string }>
            ).map((tab) => {
              const active = pivotKind === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPivotKind(tab.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#212530] text-[#F1CF83]'
                      : 'text-[#9E9586] hover:text-[#EAE3D5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredPivots.map((pivot) => (
            <article
              key={pivot.id}
              data-testid="meta-shift-pivot-card"
              className="flex flex-col justify-between rounded-lg border border-[#26221C] bg-[#111318] p-5 transition-colors hover:border-[#41382A]"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <span className="text-xs text-[#8E8678]">{pivot.subtitleEn}</span>
                    <h4 className="mt-1 font-display text-lg font-bold leading-snug text-[#F3ECE0]">
                      {pivot.titleRu}
                    </h4>
                  </div>
                  <span
                    className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-semibold whitespace-nowrap shrink-0 ${PIVOT_KIND_BADGE[pivot.kind]}`}
                  >
                    {pivot.kindLabelRu}
                  </span>
                </div>

                <p className="mt-2.5 text-xs text-[#9E9586]">
                  <span className="font-semibold text-[#E5D3AF]">Откуда переходим: </span>
                  {pivot.migratesFromRu}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-[#D8D0C3]">
                  <EntityRichText text={pivot.whyStrongIn100Ru} />
                </p>

                <p className="mt-2.5 border-t border-[#1F1C17] pt-2.5 text-xs leading-relaxed text-[#B6AEA0]">
                  <span className="font-semibold text-[#C89B3C]">Ядро сборки: </span>
                  <EntityRichText text={pivot.coreMechanicsRu} />
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1C17] pt-3 text-xs">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="text-[#8E8678]">PoE2DB:</span>
                  {pivot.keyEntities.slice(0, 4).map((ent) => (
                    <Poe2DbEntityLink key={ent} name={ent} />
                  ))}
                </div>
                {pivot.linkedBuildId && (
                  <button
                    type="button"
                    onClick={() => onSelectBuild(pivot.linkedBuildId!)}
                    className="inline-flex items-center gap-1 font-semibold text-[#E0B45A] hover:text-[#F6D58E] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>В архетип</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: 9 Build Archetypes Breakdown */}
      <section aria-labelledby="archetypes-heading">
        <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[#25211B] pb-4 sm:flex-row sm:items-end">
          <div>
            <h3
              id="archetypes-heading"
              className="font-display text-2xl font-bold text-[#F3ECE0] sm:text-3xl"
            >
              Сводка патчноута по 9 архетипам
            </h3>
            <p className="mt-1 text-xs text-[#A59D8E]">
              Нажмите «Разбор», чтобы открыть все конкретные строки изменений 1.0.0 для выбранного
              направления.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BUILD_ARCHETYPES.map((arch) => {
            const breakdown = getBuildArchetypeBreakdown(PATCH_CHANGES, arch.id);
            const style = VERDICT_STYLES[arch.verdictPolarity];
            const Icon = style.icon;

            return (
              <article
                key={arch.id}
                className="flex flex-col justify-between rounded-lg border border-[#26221C] bg-[#111318] p-5 transition-colors hover:border-[#41382A]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-xs text-[#8E8678]">{arch.nameEn}</span>
                      <h4 className="mt-0.5 font-display text-xl font-bold text-[#F3ECE0]">
                        {arch.nameRu}
                      </h4>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-semibold whitespace-nowrap shrink-0 ${style.colorClass}`}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      <span>{style.label}</span>
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-[#E5D3AF]">{arch.headlineRu}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#B6AEA0]">{arch.takeawayRu}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#1F1C17] pt-3 text-xs">
                    <span className="text-[#8E8678]">Ключевые камни:</span>
                    {arch.featuredGems.map((gem) => (
                      <Poe2DbEntityLink key={gem} name={gem} />
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#221E18] pt-3.5">
                  <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                    <span className="text-[#34D399]">+{breakdown.buffs.length} бафф</span>
                    <span className="text-[#F87171]">−{breakdown.nerfs.length} нерф</span>
                    <span className="text-[#FBBF24]">↻{breakdown.reworks.length}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectBuild(arch.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E0B45A] transition-colors hover:text-[#F6D58E] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Разбор ({breakdown.total})</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
