import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { FULL_PATCH_SECTIONS } from '../data/fullPatchSections';
import { EntityRichText } from './Poe2DbEntityLink';

export function FullPatchView() {
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FULL_PATCH_SECTIONS.filter((sec) => {
      if (selectedSectionId !== 'all' && sec.id !== selectedSectionId) {
        return false;
      }
      if (!q) return true;
      return (
        sec.title.toLowerCase().includes(q) ||
        sec.titleRu.toLowerCase().includes(q) ||
        sec.items.some((line) => line.toLowerCase().includes(q))
      );
    }).map((sec) => {
      if (!q) return sec;
      const matchedItems = sec.items.filter((line) => line.toLowerCase().includes(q));
      return {
        ...sec,
        items: matchedItems.length > 0 ? matchedItems : sec.items,
      };
    });
  }, [selectedSectionId, searchQuery]);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#25211B] pb-5 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold text-[#F6F0E4]">
            Полный патчноут 1.0.0 с авто-линковкой PoE2DB
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#A59D8E]">
            Полный оригинальный текст обновления из поста GGG #683. Все распознанные камни умений,
            поддержки, Восхождения и уники автоматически подсвечены — наведите курсор для перехода в
            PoE2DB.
          </p>
        </div>

        <a
          href="https://pathofexile2.com/community/post/683"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-[#342E25] bg-[#111318] px-3.5 py-2 text-xs font-medium text-[#E0B45A] transition-colors hover:border-[#C89B3C]/60 whitespace-nowrap shrink-0"
        >
          <span>Открыть пост #683</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 rounded-lg border border-[#26221C] bg-[#111318] p-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-7rem)] lg:w-72 lg:overflow-y-auto">
          <h3 className="font-display text-lg font-bold text-[#F3ECE0]">Оглавление</h3>
          <div className="mt-3 space-y-1">
            <button
              type="button"
              onClick={() => setSelectedSectionId('all')}
              className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                selectedSectionId === 'all'
                  ? 'bg-[#C89B3C]/15 font-semibold text-[#F1CF83]'
                  : 'text-[#BDB5A6] hover:bg-[#191C24]'
              }`}
            >
              <span>Все разделы</span>
              <span className="font-mono tabular-nums text-[#8E8678]">
                {FULL_PATCH_SECTIONS.length}
              </span>
            </button>
            {FULL_PATCH_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedSectionId(sec.id)}
                className={`flex w-full items-center justify-between gap-2 rounded px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                  selectedSectionId === sec.id
                    ? 'bg-[#C89B3C]/15 font-semibold text-[#F1CF83]'
                    : 'text-[#BDB5A6] hover:bg-[#191C24]'
                }`}
              >
                <span className="truncate">{sec.titleRu}</span>
                <span className="font-mono tabular-nums text-[#7E7669]">{sec.items.length}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="min-w-0 flex-1 space-y-5">
          <div className="relative">
            <label htmlFor="raw-patch-search" className="sr-only">
              Поиск по полному тексту патчноута
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8678]"
              aria-hidden="true"
            />
            <input
              id="raw-patch-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по полному патчноуту (например: Headhunter, Blood Mage, Galvanic)..."
              className="w-full rounded-md border border-[#322C24] bg-[#111318] py-2.5 pl-9 pr-3 text-sm text-[#F3ECE0] placeholder:text-[#766E61] focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
            />
          </div>

          {filteredSections.length === 0 ? (
            <div className="rounded-lg border border-[#26221C] bg-[#111318] p-8 text-center text-sm text-[#9E9586]">
              Совпадений в полном патчноуте не найдено.
            </div>
          ) : (
            filteredSections.map((sec) => (
              <div
                key={sec.id}
                className="rounded-lg border border-[#26221C] bg-[#111318] p-5 sm:p-6"
              >
                <div className="border-b border-[#221E18] pb-3">
                  <span className="text-xs text-[#8E8678]">{sec.title}</span>
                  <h3 className="mt-0.5 font-display text-2xl font-bold text-[#F3ECE0]">
                    {sec.titleRu}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#CFC6B6]">
                  {sec.items.map((line, idx) => (
                    <li key={idx} className="border-b border-[#191713] pb-2.5 last:border-b-0 last:pb-0">
                      <EntityRichText text={line} />
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
