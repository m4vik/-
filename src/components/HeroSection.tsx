import { ExternalLink, Flame, RefreshCw, ShieldAlert, TrendingDown, TrendingUp } from 'lucide-react';
import heroCitadelImg from '../assets/images/poe2_hero_citadel_1796692755698.jpg';
import type { PatchStats } from '../utils/patchAnalyzer';
import type { Polarity } from '../types/patch';

interface HeroSectionProps {
  stats: PatchStats;
  activePolarity: Polarity | 'all';
  onQuickPolarity: (polarity: Polarity | 'all') => void;
}

export function HeroSection({ stats, activePolarity, onQuickPolarity }: HeroSectionProps) {
  const kpis: Array<{
    id: Polarity;
    label: string;
    value: number;
    hint: string;
    accentClass: string;
    activeBorderClass: string;
    icon: typeof TrendingUp;
  }> = [
    {
      id: 'buff',
      label: 'Баффы',
      value: stats.buffs,
      hint: 'Усиления камней, механик и уников',
      accentClass: 'text-[#34D399]',
      activeBorderClass: 'border-[#34D399]/60 bg-[#34D399]/5',
      icon: TrendingUp,
    },
    {
      id: 'nerf',
      label: 'Нерфы',
      value: stats.nerfs,
      hint: 'Снижение цифр, крита и потолков',
      accentClass: 'text-[#F87171]',
      activeBorderClass: 'border-[#F87171]/60 bg-[#F87171]/5',
      icon: TrendingDown,
    },
    {
      id: 'rework',
      label: 'Реворки',
      value: stats.reworks,
      hint: 'Смена формул и принципов работы',
      accentClass: 'text-[#FBBF24]',
      activeBorderClass: 'border-[#FBBF24]/60 bg-[#FBBF24]/5',
      icon: RefreshCw,
    },
    {
      id: 'new',
      label: 'Новое в 1.0.0',
      value: stats.newItems,
      hint: 'Классы, Восхождения, Keystones и саппорты',
      accentClass: 'text-[#60A5FA]',
      activeBorderClass: 'border-[#60A5FA]/60 bg-[#60A5FA]/5',
      icon: Flame,
    },
  ];

  return (
    <section id="top" className="border-b border-[#25211B] bg-[#0B0C10]">
      <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:py-8">
        <div className="relative overflow-hidden rounded-xl border border-[#2B251D] bg-[#111319]">
          <img
            src={heroCitadelImg}
            alt="Разрушенная цитадель Ориата в обновлении Path of Exile 2 1.0.0"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#090A0D] via-[#090A0D]/85 to-[#090A0D]/40"
          />
          <div className="relative z-10 flex min-h-[240px] flex-col justify-center p-5 sm:min-h-[280px] sm:p-8 lg:p-10">
            <p className="text-xs font-medium tracking-wide text-[#C89B3C]">
              Content Update 1.0.0 · Full Release · Conquerors of Wraeclast
            </p>
            <h1 className="mt-2 max-w-2xl font-display text-3xl font-bold leading-tight text-[#F6F0E4] sm:text-4xl lg:text-5xl [text-wrap:balance]">
              Анализатор патчноута Path of Exile 2
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CFC6B6] sm:text-base">
              Разбор ключевых баффов, нерфов и реворков билдов, активных камней, саппортов и
              уникальных предметов из релиза 1.0.0. Наведите курсор на любое выделенное название,
              чтобы сразу открыть страницу в PoE2DB.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="https://pathofexile2.com/community/post/683"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#3C3327] bg-[#151820]/90 px-4 py-2 text-xs font-medium text-[#E5DDD0] transition-colors hover:border-[#C89B3C]/60 hover:text-white whitespace-nowrap shrink-0"
              >
                <ShieldAlert className="h-3.5 w-3.5 text-[#C89B3C]" aria-hidden="true" />
                <span>Оригинал на pathofexile2.com</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <span className="text-xs text-[#A59D8E]">
                Акты 5–6 · Дуэлянт и Тень · {stats.total} ключевых разборов
              </span>
            </div>
          </div>
        </div>

        {/* 4-column KPI Strip directly below hero */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {kpis.map((item) => {
            const Icon = item.icon;
            const isSelected = activePolarity === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onQuickPolarity(item.id)}
                className={`group flex flex-col justify-between rounded-lg border p-3.5 sm:p-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C89B3C] ${
                  isSelected
                    ? item.activeBorderClass
                    : 'border-[#26221C] bg-[#111318] hover:border-[#C89B3C]/50 hover:bg-[#151820]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#A59D8E] group-hover:text-[#E6E1D6]">
                    {item.label}
                  </span>
                  <Icon className={`h-4 w-4 shrink-0 ${item.accentClass}`} aria-hidden="true" />
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <span className={`font-mono text-2xl font-semibold tabular-nums ${item.accentClass}`}>
                    {item.value}
                  </span>
                  <span className="text-[11px] text-[#7D7568] group-hover:text-[#B5AC9D] whitespace-nowrap">
                    {isSelected ? 'Сбросить' : 'Фильтр →'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#8C8477] line-clamp-1">{item.hint}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
