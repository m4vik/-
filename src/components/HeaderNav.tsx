import { ExternalLink } from 'lucide-react';

export type ActiveTab = 'explorer' | 'builds' | 'farms' | 'patchnotes';

interface HeaderNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export function HeaderNav({ activeTab, onSelectTab }: HeaderNavProps) {
  const navItems: Array<{ id: ActiveTab; label: string; mobileLabel: string }> = [
    { id: 'explorer', label: 'Баффы и нерфы', mobileLabel: 'Баффы' },
    { id: 'builds', label: 'Билды и мета', mobileLabel: 'Билды' },
    { id: 'farms', label: 'Фарм и фермы', mobileLabel: 'Фермы' },
    { id: 'patchnotes', label: 'Полный патчноут', mobileLabel: 'Патчноут' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#25211B] bg-[#090A0D]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 sm:gap-8 px-3 py-3 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('explorer');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-base sm:text-xl font-bold tracking-wide text-[#EFE6D5] whitespace-nowrap shrink-0 transition-colors hover:text-[#E0B45A]"
        >
          <span className="sm:hidden">PoE2 · 1.0.0</span>
          <span className="hidden sm:inline">Path of Exile 2 · 1.0.0</span>
        </a>

        <nav aria-label="Разделы анализатора" className="flex items-center gap-3 sm:gap-6">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`border-b-2 py-1 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C89B3C] ${
                  isActive
                    ? 'border-[#C89B3C] text-[#F1CF83]'
                    : 'border-transparent text-[#A59D8E] hover:text-[#EAE3D5]'
                }`}
              >
                <span className="sm:hidden">{item.mobileLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
          <a
            href="https://pathofexile2.com/community/post/683"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1 py-1 text-sm font-medium text-[#A59D8E] transition-colors hover:text-[#EAE3D5] whitespace-nowrap shrink-0"
          >
            <span>Источник GGG</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        <div className="hidden sm:flex items-center shrink-0">
          <a
            href="https://poe2db.tw/ru/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#C89B3C]/60 bg-[#C89B3C]/15 px-4 py-2 text-xs font-semibold text-[#F1CF83] transition-colors duration-150 hover:bg-[#C89B3C]/25 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
          >
            <span>База PoE2DB</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
