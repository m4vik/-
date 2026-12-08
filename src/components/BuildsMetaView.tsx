import { ArrowRight, Flame, RefreshCw, TrendingDown, TrendingUp } from 'lucide-react';
import { BUILD_ARCHETYPES, PATCH_CHANGES } from '../data/patchChanges';
import type { BuildArchetypeId, Polarity } from '../types/patch';
import { getBuildArchetypeBreakdown } from '../utils/patchAnalyzer';
import { Poe2DbEntityLink } from './Poe2DbEntityLink';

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

export function BuildsMetaView({ onSelectBuild }: BuildsMetaViewProps) {
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[#25211B] pb-5 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold text-[#F6F0E4]">
            Влияние 1.0.0 на билды и архетипы
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#A59D8E]">
            Сводный разбор того, какие архетипы выиграли от релиза Conquerors of Wraeclast, а где
            придётся пересобирать крит, спектров или экипировку.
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
                    <h3 className="mt-0.5 font-display text-xl font-bold text-[#F3ECE0]">
                      {arch.nameRu}
                    </h3>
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
  );
}
