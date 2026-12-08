import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Flame,
  RefreshCw,
  RotateCcw,
  Search,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import gemAltarImg from '../assets/images/poe2_gem_altar_1796692755755.jpg';
import {
  BUILD_ARCHETYPES,
  PATCH_CATEGORIES,
  PATCH_CHANGES,
} from '../data/patchChanges';
import type {
  BuildArchetypeId,
  PatchCategoryId,
  PatchChangeEntry,
  Polarity,
} from '../types/patch';
import { computePatchStats, filterPatchEntries } from '../utils/patchAnalyzer';
import { EntityRichText, Poe2DbEntityLink } from './Poe2DbEntityLink';

interface ChangesExplorerProps {
  category: PatchCategoryId | 'all';
  polarity: Polarity | 'all';
  build: BuildArchetypeId | 'all';
  query: string;
  onCategoryChange: (cat: PatchCategoryId | 'all') => void;
  onPolarityChange: (pol: Polarity | 'all') => void;
  onBuildChange: (b: BuildArchetypeId | 'all') => void;
  onQueryChange: (q: string) => void;
  onResetFilters: () => void;
  onOpenFarms?: () => void;
}

const POLARITY_META: Record<
  Polarity,
  {
    label: string;
    badgeText: string;
    colorClass: string;
    icon: typeof TrendingUp;
  }
> = {
  buff: {
    label: 'Бафф',
    badgeText: '+ Бафф',
    colorClass: 'text-[#34D399] border-[#34D399]/30 bg-[#34D399]/10',
    icon: TrendingUp,
  },
  nerf: {
    label: 'Нерф',
    badgeText: '− Нерф',
    colorClass: 'text-[#F87171] border-[#F87171]/30 bg-[#F87171]/10',
    icon: TrendingDown,
  },
  rework: {
    label: 'Реворк',
    badgeText: '↻ Реворк',
    colorClass: 'text-[#FBBF24] border-[#FBBF24]/30 bg-[#FBBF24]/10',
    icon: RefreshCw,
  },
  new: {
    label: 'Новое',
    badgeText: '+ Новое',
    colorClass: 'text-[#60A5FA] border-[#60A5FA]/30 bg-[#60A5FA]/10',
    icon: Flame,
  },
};

function PatchEntryCard({ entry }: { entry: PatchChangeEntry }) {
  const [expanded, setExpanded] = useState(false);
  const meta = POLARITY_META[entry.polarity];
  const Icon = meta.icon;

  const buildNames = entry.builds
    .map((bId) => BUILD_ARCHETYPES.find((b) => b.id === bId)?.nameRu ?? bId)
    .slice(0, 3);

  return (
    <article
      data-testid="patch-entry-card"
      className="rounded-lg border border-[#26221C] bg-[#111318] p-5 transition-colors duration-150 hover:border-[#41382A]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8678]">
            <span>{entry.subgroup}</span>
            <span aria-hidden="true">·</span>
            <span>{buildNames.join(' / ')}</span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#F3ECE0] sm:text-lg">
            <Poe2DbEntityLink
              name={entry.poe2dbName ?? entry.name}
              kind={entry.entityKind}
              note={entry.ruTitle}
              className="font-semibold"
            />
            {(() => {
              const cleaned = entry.ruTitle.startsWith(`${entry.name} — `)
                ? entry.ruTitle.slice(entry.name.length + 3)
                : entry.ruTitle.startsWith(entry.name)
                  ? entry.ruTitle.slice(entry.name.length).replace(/^\s*[—-]\s*/, '')
                  : entry.ruTitle;
              return cleaned ? (
                <span className="ml-2 text-[#CFC6B6] font-normal">— {cleaned}</span>
              ) : null;
            })()}
          </h3>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 ${meta.colorClass}`}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{meta.label}</span>
        </span>
      </div>

      {entry.beforeAfter && (
        <div className="mt-3 rounded border border-[#221F1A] bg-[#0B0C10] px-3 py-2 font-mono text-xs text-[#DFC48C] tabular-nums">
          {entry.beforeAfter}
        </div>
      )}

      <p className="mt-3 text-sm leading-relaxed text-[#D8D0C3]">
        <EntityRichText text={entry.summaryRu} />
      </p>

      <p className="mt-2.5 text-xs leading-relaxed text-[#A59D8E]">
        <span className="font-semibold text-[#C89B3C]">Влияние на билд: </span>
        {entry.buildImpactRu}
      </p>

      {entry.relatedEntities && entry.relatedEntities.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#1F1C17] pt-3 text-xs text-[#8E8678]">
          <span>Связанные в PoE2DB:</span>
          {entry.relatedEntities.map((rel) => (
            <Poe2DbEntityLink key={rel} name={rel} />
          ))}
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E9586] transition-colors hover:text-[#EAE3D5] cursor-pointer"
        >
          {expanded ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Скрыть оригинал патчноута</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Оригинал GGG (EN)</span>
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-2.5 rounded border border-[#24201A] bg-[#0B0C10] p-3 text-xs leading-relaxed text-[#B6AEA0]">
          <EntityRichText text={entry.rawText} />
        </div>
      )}
    </article>
  );
}

export function ChangesExplorer({
  category,
  polarity,
  build,
  query,
  onCategoryChange,
  onPolarityChange,
  onBuildChange,
  onQueryChange,
  onResetFilters,
  onOpenFarms,
}: ChangesExplorerProps) {
  const [showCategoryGuide, setShowCategoryGuide] = useState(true);
  const stats = computePatchStats(PATCH_CHANGES);
  const filtered = filterPatchEntries(PATCH_CHANGES, {
    category,
    polarity,
    build,
    query,
  });

  const activeCategoryMeta =
    category === 'all' ? null : PATCH_CATEGORIES.find((c) => c.id === category) ?? null;

  const polarityTabs: Array<{ id: Polarity | 'all'; label: string }> = [
    { id: 'all', label: 'Все изменения' },
    { id: 'buff', label: 'Баффы' },
    { id: 'nerf', label: 'Нерфы' },
    { id: 'rework', label: 'Реворки' },
    { id: 'new', label: 'Новое' },
  ];

  const hasActiveFilter =
    category !== 'all' || polarity !== 'all' || build !== 'all' || query.trim().length > 0;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* Sidebar Filters */}
        <aside className="w-full shrink-0 space-y-6 lg:w-72">
          <div className="rounded-lg border border-[#26221C] bg-[#111318] p-4">
            <h2 className="font-display text-lg font-bold text-[#F3ECE0]">
              Категории патча
            </h2>
            <div className="mt-3 space-y-1">
              <button
                type="button"
                onClick={() => onCategoryChange('all')}
                className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === 'all'
                    ? 'bg-[#C89B3C]/15 font-semibold text-[#F1CF83]'
                    : 'text-[#BDB5A6] hover:bg-[#191C24] hover:text-white'
                }`}
              >
                <span className="truncate">Все разделы</span>
                <span className="font-mono text-xs tabular-nums text-[#8E8678]">
                  {stats.total}
                </span>
              </button>

              {PATCH_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onCategoryChange(cat.id)}
                    title={cat.description}
                    className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#C89B3C]/15 font-semibold text-[#F1CF83]'
                        : 'text-[#BDB5A6] hover:bg-[#191C24] hover:text-white'
                    }`}
                  >
                    <span className="truncate">{cat.label}</span>
                    <span className="font-mono text-xs tabular-nums text-[#8E8678]">
                      {stats.byCategory[cat.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-[#26221C] bg-[#111318] p-4">
            <label
              htmlFor="build-archetype-select"
              className="block font-display text-lg font-bold text-[#F3ECE0]"
            >
              Фильтр по билду
            </label>
            <select
              id="build-archetype-select"
              value={build}
              onChange={(e) => onBuildChange(e.target.value as BuildArchetypeId | 'all')}
              className="mt-3 w-full rounded-md border border-[#322C24] bg-[#0B0C10] px-3 py-2.5 text-sm text-[#EAE3D5] focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
            >
              <option value="all">Все архетипы билдов</option>
              {BUILD_ARCHETYPES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.nameRu}
                </option>
              ))}
            </select>
            <p className="mt-2.5 text-xs leading-relaxed text-[#8E8678]">
              Наведите курсор на любое подсвеченное умение или уник в списке справа, чтобы открыть
              карточку PoE2DB.
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#26221C] bg-[#111318]">
            <div className="relative">
              <img
                src={gemAltarImg}
                alt="Самоцветы умений и поддержки Path of Exile 2"
                referrerPolicy="no-referrer"
                className="h-32 w-full object-cover opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111318] via-[#111318]/40 to-transparent"
              />
            </div>
            <div className="p-4 pt-2">
              <h3 className="font-display text-base font-bold text-[#F3ECE0]">
                Каталог камней в PoE2DB
              </h3>
              <p className="mt-1 text-xs text-[#9E9586]">
                Быстрый переход к полным таблицам уровней и тегов камней.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href="https://poe2db.tw/ru/Skill_Gems"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-[#342E25] bg-[#171A22] px-2.5 py-1.5 text-xs font-medium text-[#E0B45A] transition-colors hover:border-[#C89B3C]/60"
                >
                  <span>Skill Gems</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://poe2db.tw/ru/Support_Gems"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-[#342E25] bg-[#171A22] px-2.5 py-1.5 text-xs font-medium text-[#8CB9E8] transition-colors hover:border-[#8CB9E8]/60"
                >
                  <span>Support Gems</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 space-y-5">
          <div className="rounded-lg border border-[#26221C] bg-[#111318] p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1">
                <label htmlFor="patch-search-input" className="sr-only">
                  Поиск по камням, предметам и изменениям
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8678]"
                  aria-hidden="true"
                />
                <input
                  id="patch-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="Поиск по камням, механикам, предметам (например: Spark, Decay, Gas Arrow, Атлас)..."
                  className="w-full rounded-md border border-[#322C24] bg-[#0B0C10] py-2.5 pl-9 pr-3 text-sm text-[#F3ECE0] placeholder:text-[#766E61] focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
                />
              </div>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#352F26] bg-[#181B22] px-3 py-2 text-xs font-medium text-[#D6CDBD] transition-colors hover:border-[#C89B3C]/50 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Сбросить</span>
                </button>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Фильтр по типу изменения"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-[#0B0C10] p-1 border border-[#221F1A]"
              >
                {polarityTabs.map((tab) => {
                  const active = polarity === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onPolarityChange(tab.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

              <p className="font-mono text-xs text-[#8E8678] tabular-nums">
                Найдено: <span className="font-semibold text-[#E6E1D6]">{filtered.length}</span> из{' '}
                {stats.total}
              </p>
            </div>
          </div>

          {/* Category description banner (single category) or Categories guide (when 'all' is active) */}
          {activeCategoryMeta ? (
            <section
              aria-label={`Описание категории: ${activeCategoryMeta.label}`}
              className="rounded-lg border border-[#3B3122] bg-[#12141B] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#C89B3C]">
                    {activeCategoryMeta.highlights} ·{' '}
                    <span className="font-mono tabular-nums">
                      {stats.byCategory[activeCategoryMeta.id]} изменений
                    </span>
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#F3ECE0]">
                    {activeCategoryMeta.label}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {activeCategoryMeta.id === 'campaign-endgame' && onOpenFarms && (
                    <button
                      type="button"
                      onClick={onOpenFarms}
                      className="rounded-md border border-[#C89B3C]/60 bg-[#C89B3C]/15 px-3 py-1.5 text-xs font-semibold text-[#F1CF83] transition-colors hover:bg-[#C89B3C]/25 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Открыть гайд по фермам →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onCategoryChange('all')}
                    className="rounded-md border border-[#322C24] bg-[#0B0C10] px-3 py-1.5 text-xs font-medium text-[#BDB5A6] transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Все категории
                  </button>
                </div>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CFC6B6]">
                {activeCategoryMeta.description}
              </p>
            </section>
          ) : (
            !hasActiveFilter && (
              <section
                aria-label="Описания категорий патча 1.0.0"
                className="space-y-3"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#25211B] pb-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#F3ECE0]">
                      Структура патчноута: 7 категорий 1.0.0
                    </h2>
                    <p className="mt-0.5 text-xs text-[#8E8678]">
                      Нажмите на любую категорию, чтобы отфильтровать соответствующие изменения.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCategoryGuide((prev) => !prev)}
                    aria-expanded={showCategoryGuide}
                    className="inline-flex items-center gap-1.5 rounded border border-[#322C24] bg-[#111318] px-3 py-1.5 text-xs font-medium text-[#BDB5A6] transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {showCategoryGuide ? (
                      <>
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Свернуть</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Показать</span>
                      </>
                    )}
                  </button>
                </div>

                {showCategoryGuide && (
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {PATCH_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => onCategoryChange(cat.id)}
                        className="group flex flex-col justify-between rounded-lg border border-[#26221C] bg-[#111318] p-4 text-left transition-colors hover:border-[#C89B3C]/50 hover:bg-[#151820] cursor-pointer"
                      >
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-display text-base font-bold text-[#F1CF83] group-hover:text-[#F6DC9E]">
                              {cat.label}
                            </span>
                            <span className="font-mono text-xs tabular-nums text-[#8E8678]">
                              {stats.byCategory[cat.id]}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] font-medium text-[#8E8678]">
                            {cat.highlights}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#C9C1B2]">
                            {cat.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </section>
            )
          )}

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-[#26221C] bg-[#111318] p-10 text-center">
              <h3 className="font-display text-2xl font-bold text-[#F3ECE0]">
                Изменения не найдены
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#9E9586]">
                По текущим фильтрам и поисковому запросу ничего не нашлось. Попробуйте очистить
                поиск или выбрать другой архетип билда.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-md border border-[#C89B3C]/60 bg-[#C89B3C]/15 px-4 py-2 text-xs font-semibold text-[#F1CF83] transition-colors hover:bg-[#C89B3C]/25 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Сбросить все фильтры</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((entry) => (
                <PatchEntryCard key={entry.id} entry={entry} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
