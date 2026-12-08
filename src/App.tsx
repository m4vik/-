import { useState } from 'react';
import { BuildsMetaView } from './components/BuildsMetaView';
import { ChangesExplorer } from './components/ChangesExplorer';
import { FarmingGuideView } from './components/FarmingGuideView';
import { FullPatchView } from './components/FullPatchView';
import { HeaderNav, type ActiveTab } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { PATCH_CHANGES } from './data/patchChanges';
import type { BuildArchetypeId, PatchCategoryId, Polarity } from './types/patch';
import { computePatchStats } from './utils/patchAnalyzer';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('explorer');
  const [category, setCategory] = useState<PatchCategoryId | 'all'>('all');
  const [polarity, setPolarity] = useState<Polarity | 'all'>('all');
  const [build, setBuild] = useState<BuildArchetypeId | 'all'>('all');
  const [query, setQuery] = useState('');

  const stats = computePatchStats(PATCH_CHANGES);

  const handleResetFilters = () => {
    setCategory('all');
    setPolarity('all');
    setBuild('all');
    setQuery('');
  };

  const handleQuickPolarity = (pol: Polarity | 'all') => {
    setActiveTab('explorer');
    setPolarity((prev) => (prev === pol ? 'all' : pol));
  };

  const handleSelectBuildFromMeta = (buildId: BuildArchetypeId) => {
    setCategory('all');
    setPolarity('all');
    setQuery('');
    setBuild(buildId);
    setActiveTab('explorer');
    window.scrollTo({ top: 360, behavior: 'smooth' });
  };

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenFarms = () => {
    setActiveTab('farms');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen bg-[#090A0D] text-[#E6E1D6]">
      <HeaderNav activeTab={activeTab} onSelectTab={handleTabChange} />

      {activeTab === 'explorer' && (
        <>
          <HeroSection
            stats={stats}
            activePolarity={polarity}
            onQuickPolarity={handleQuickPolarity}
          />
          <ChangesExplorer
            category={category}
            polarity={polarity}
            build={build}
            query={query}
            onCategoryChange={setCategory}
            onPolarityChange={setPolarity}
            onBuildChange={setBuild}
            onQueryChange={setQuery}
            onResetFilters={handleResetFilters}
            onOpenFarms={handleOpenFarms}
          />
        </>
      )}

      {activeTab === 'builds' && (
        <BuildsMetaView onSelectBuild={handleSelectBuildFromMeta} />
      )}

      {activeTab === 'farms' && <FarmingGuideView />}

      {activeTab === 'patchnotes' && <FullPatchView />}

      <footer className="mt-12 border-t border-[#221E18] bg-[#0B0C10] py-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-4 text-xs text-[#8E8678] sm:flex-row sm:items-center sm:px-6">
          <p>
            Анализатор патчноута Path of Exile 2 (Content Update 1.0.0 — Conquerors of Wraeclast).
            Неофициальный инструмент сообщества.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://pathofexile2.com/community/post/683"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E0B45A] transition-colors"
            >
              Официальный патчноут #683
            </a>
            <a
              href="https://poe2db.tw/ru/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E0B45A] transition-colors"
            >
              PoE2DB Wiki
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
