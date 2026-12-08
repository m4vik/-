import { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Compass,
  Flame,
  RefreshCw,
  RotateCcw,
  Search,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  FARM_FOCUS_CATEGORIES,
  FARMING_STRATEGIES,
  FARMING_TRANSITION_SUMMARY,
} from '../data/farmingStrategies';
import type { FarmFocusId, FarmingStrategyEntry, Polarity } from '../types/patch';
import { filterFarmingStrategies } from '../utils/patchAnalyzer';
import { EntityRichText, Poe2DbEntityLink } from './Poe2DbEntityLink';

const FARM_STATUS_META: Record<
  Polarity,
  { label: string; colorClass: string; icon: typeof TrendingUp }
> = {
  buff: {
    label: 'Усилено',
    colorClass: 'text-[#34D399] border-[#34D399]/30 bg-[#34D399]/10',
    icon: TrendingUp,
  },
  new: {
    label: 'Новое в 1.0.0',
    colorClass: 'text-[#60A5FA] border-[#60A5FA]/30 bg-[#60A5FA]/10',
    icon: Flame,
  },
  rework: {
    label: 'Переработка',
    colorClass: 'text-[#FBBF24] border-[#FBBF24]/30 bg-[#FBBF24]/10',
    icon: RefreshCw,
  },
  nerf: {
    label: 'Ослаблено',
    colorClass: 'text-[#F87171] border-[#F87171]/30 bg-[#F87171]/10',
    icon: TrendingDown,
  },
};

function FarmStrategyCard({ item }: { item: FarmingStrategyEntry }) {
  const [expanded, setExpanded] = useState(false);
  const meta = FARM_STATUS_META[item.polarity];
  const Icon = meta.icon;

  return (
    <article
      data-testid="farm-strategy-card"
      className="flex flex-col justify-between rounded-lg border border-[#26221C] bg-[#111318] p-5 transition-colors duration-150 hover:border-[#41382A]"
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8678]">
              <span>{item.focusLabelRu}</span>
              <span aria-hidden="true">·</span>
              <span>{item.lootTypeRu}</span>
            </div>
            <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#F3ECE0]">
              {item.titleRu}
            </h3>
            <p className="mt-0.5 text-xs text-[#8E8678]">{item.subtitleEn}</p>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 ${meta.colorClass}`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{meta.label}</span>
          </span>
        </div>

        <div className="mt-3 rounded border border-[#221F1A] bg-[#0B0C10] px-3 py-2 font-mono text-xs text-[#DFC48C] tabular-nums">
          {item.keyChangeBadge}
        </div>

        {item.metaComparison055Ru && (
          <p className="mt-3 text-xs leading-relaxed text-[#BDB5A6]">
            <span className="font-semibold text-[#F1CF83]">0.5 / 0.5.5 → 1.0.0: </span>
            <EntityRichText text={item.metaComparison055Ru} />
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-[#D8D0C3]">
          <EntityRichText text={item.patchSummaryRu} />
        </p>

        <div className="mt-3.5 space-y-2 border-t border-[#1F1C17] pt-3 text-xs leading-relaxed">
          <p className="text-[#CFC6B6]">
            <span className="font-semibold text-[#C89B3C]">Тактика фарма: </span>
            <EntityRichText text={item.strategyAdviceRu} />
          </p>
          <p className="text-[#A59D8E]">
            <span className="font-semibold text-[#EAE3D5]">Атлас и сетап: </span>
            {item.atlasSetupRu}
          </p>
        </div>

        {item.riskOrCaveatRu && (
          <div className="mt-3 flex items-start gap-2 rounded bg-[#F87171]/10 px-3 py-2 text-xs leading-relaxed text-[#F2B8B5]">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F87171]" aria-hidden="true" />
            <span>{item.riskOrCaveatRu}</span>
          </div>
        )}

        {item.relatedEntities && item.relatedEntities.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#1F1C17] pt-3 text-xs text-[#8E8678]">
            <span>PoE2DB:</span>
            {item.relatedEntities.map((rel) => (
              <Poe2DbEntityLink key={rel} name={rel} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-3.5 pt-1">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E9586] transition-colors hover:text-[#EAE3D5] cursor-pointer"
        >
          {expanded ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Скрыть строки патчноута</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Оригинал GGG ({item.rawLines.length})</span>
            </>
          )}
        </button>

        {expanded && (
          <ul className="mt-2.5 space-y-1.5 rounded border border-[#24201A] bg-[#0B0C10] p-3 text-xs leading-relaxed text-[#B6AEA0]">
            {item.rawLines.map((line, i) => (
              <li key={i} className="border-b border-[#191713] pb-1.5 last:border-b-0 last:pb-0">
                <EntityRichText text={line} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function FarmingGuideView() {
  const [focus, setFocus] = useState<FarmFocusId | 'all'>('all');
  const [polarity, setPolarity] = useState<Polarity | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = filterFarmingStrategies(FARMING_STRATEGIES, {
    focus,
    polarity,
    query,
  });

  const activeFocusMeta =
    focus === 'all' ? null : FARM_FOCUS_CATEGORIES.find((f) => f.id === focus) ?? null;

  const polarityOptions: Array<{ id: Polarity | 'all'; label: string }> = [
    { id: 'all', label: 'Все фермы' },
    { id: 'new', label: 'Новое в 1.0.0' },
    { id: 'buff', label: 'Усилено' },
    { id: 'rework', label: 'Реворк' },
    { id: 'nerf', label: 'Ослаблено' },
  ];

  const hasFilters = focus !== 'all' || polarity !== 'all' || query.trim().length > 0;

  const resetFilters = () => {
    setFocus('all');
    setPolarity('all');
    setQuery('');
  };

  const summaryStrip = [
    {
      value: '75 очков',
      label: 'Новый Атлас 1.0.0',
      detail: 'Сокращено дерево; сложные моды вынесены в опциональный выбор',
      tone: 'text-[#F1CF83]',
    },
    {
      value: '100+ замков',
      label: 'Завоеватели Рэкласта',
      detail: 'Осады фракций, Fractured-рефорж и командиры на Waystones',
      tone: 'text-[#60A5FA]',
    },
    {
      value: '50% макс.',
      label: 'Качество и Сущности',
      detail: 'Хардкап качества вырос с 40% до 50% + Essence of the Breach',
      tone: 'text-[#34D399]',
    },
    {
      value: '−4 омена',
      label: 'Нерф Ритуала и Бездны',
      detail: 'Удалены Chaotic Omens; Amanamu и фрагменты без лёгкого скейла',
      tone: 'text-[#F87171]',
    },
  ];

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="border-b border-[#25211B] pb-6">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#C89B3C]">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Conquerors of Wraeclast · Endgame & League Changes</span>
        </div>
        <h2 className="mt-1.5 font-display text-3xl font-bold text-[#F6F0E4] sm:text-4xl [text-wrap:balance]">
          Фермы и эндгейм-фарм в патче 1.0.0
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#A59D8E]">
          Какие стратегии фарма получили бафф, что принесли крепости фракций и командиры Атласа, и
          почему старые схемы через Tablet Waystone% на боссов, Бездну и Chaotic Omens в Ритуале
          больше не работают по-прежнему.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {summaryStrip.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-lg border border-[#26221C] bg-[#111318] p-3.5 sm:p-4"
            >
              <span className="block text-xs font-medium text-[#A59D8E]">{kpi.label}</span>
              <span className={`mt-1.5 block font-mono text-xl sm:text-2xl font-semibold tabular-nums ${kpi.tone}`}>
                {kpi.value}
              </span>
              <p className="mt-1 text-xs text-[#8C8477]">{kpi.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-[#26221C] bg-[#111318] p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1F1C17] pb-3">
            <h3 className="font-display text-lg font-bold text-[#F3ECE0]">
              Эволюция фарма: что работало в 0.5 / 0.5.5 → что меняется в 1.0.0
            </h3>
            <span className="text-xs text-[#8E8678]">Сводка по главным схемам</span>
          </div>
          <div className="divide-y divide-[#1F1C17]">
            {FARMING_TRANSITION_SUMMARY.map((row) => {
              const toneClass =
                row.verdict === 'buff'
                  ? 'text-[#34D399]'
                  : row.verdict === 'nerf'
                    ? 'text-[#F87171]'
                    : 'text-[#FBBF24]';
              return (
                <div
                  key={row.from055}
                  className="grid grid-cols-1 gap-2 py-3 text-xs leading-relaxed md:grid-cols-12 md:items-start md:gap-4"
                >
                  <div className="font-medium text-[#E5D3AF] md:col-span-4">
                    <EntityRichText text={row.from055} />
                  </div>
                  <div className="text-[#CFC6B6] md:col-span-6">
                    <EntityRichText text={row.to100} />
                  </div>
                  <div className={`font-semibold md:col-span-2 md:text-right ${toneClass}`}>
                    {row.verdictLabel}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Focus & Search Controls */}
      <div className="mt-6 rounded-lg border border-[#26221C] bg-[#111318] p-4 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFocus('all')}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              focus === 'all'
                ? 'border-[#C89B3C]/60 bg-[#C89B3C]/15 text-[#F1CF83]'
                : 'border-[#2D2820] bg-[#0B0C10] text-[#BDB5A6] hover:text-white'
            }`}
          >
            Все направления
          </button>
          {FARM_FOCUS_CATEGORIES.map((cat) => {
            const active = focus === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFocus(cat.id)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#C89B3C]/60 bg-[#C89B3C]/15 text-[#F1CF83]'
                    : 'border-[#2D2820] bg-[#0B0C10] text-[#BDB5A6] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {activeFocusMeta && (
          <p className="text-xs leading-relaxed text-[#CFC6B6]">
            <span className="font-semibold text-[#E0B45A]">{activeFocusMeta.label}: </span>
            {activeFocusMeta.description}
          </p>
        )}

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <label htmlFor="farm-search-input" className="sr-only">
              Поиск по фермам и механикам фарма
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8678]"
              aria-hidden="true"
            />
            <input
              id="farm-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по фермам (например: Delirium, Doryani, Amanamu, Ритуал, Waystones)..."
              className="w-full rounded-md border border-[#322C24] bg-[#0B0C10] py-2.5 pl-9 pr-3 text-sm text-[#F3ECE0] placeholder:text-[#766E61] focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Фильтр ферм по статусу в 1.0.0"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[#221F1A] bg-[#0B0C10] p-1"
            >
              {polarityOptions.map((opt) => {
                const active = polarity === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPolarity(opt.id)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#212530] text-[#F1CF83]'
                        : 'text-[#9E9586] hover:text-[#EAE3D5]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#352F26] bg-[#181B22] px-3 py-2 text-xs font-medium text-[#D6CDBD] transition-colors hover:border-[#C89B3C]/50 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Сбросить</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E8678]">
        <span>Нажмите «Оригинал GGG», чтобы сверить точные формулировки из поста #683.</span>
        <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
          Показано: <strong className="text-[#E6E1D6]">{filtered.length}</strong> из{' '}
          {FARMING_STRATEGIES.length}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-5 rounded-lg border border-[#26221C] bg-[#111318] p-10 text-center">
          <h3 className="font-display text-2xl font-bold text-[#F3ECE0]">
            Фермы не найдены
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#9E9586]">
            По выбранному фильтру или запросу ничего не нашлось. Сбросьте фильтры, чтобы увидеть все
            актуальные эндгейм-стратегии 1.0.0.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#C89B3C]/60 bg-[#C89B3C]/15 px-4 py-2 text-xs font-semibold text-[#F1CF83] transition-colors hover:bg-[#C89B3C]/25 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Сбросить фильтры</span>
          </button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filtered.map((item) => (
            <FarmStrategyCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
