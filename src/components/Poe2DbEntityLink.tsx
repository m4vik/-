import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import type { Poe2EntityRef } from '../types/patch';
import { getPoe2DbSearchUrl, getPoe2DbUrl, tokenizeEntities } from '../utils/poe2db';
import { POE2_ENTITY_DICTIONARY } from '../data/patchChanges';

interface Poe2DbEntityLinkProps {
  name: string;
  label?: string;
  kind?: Poe2EntityRef['kind'];
  note?: string;
  className?: string;
}

const KIND_LABELS: Record<Poe2EntityRef['kind'], string> = {
  skill: 'Камень умения',
  support: 'Камень поддержки',
  ascendancy: 'Восхождение',
  unique: 'Уникальный предмет',
  keystone: 'Ключевое умение / механика',
  class: 'Класс персонажа',
};

const KIND_TEXT_COLORS: Record<Poe2EntityRef['kind'], string> = {
  skill: 'text-[#E0B45A] decoration-[#E0B45A]/45 hover:text-[#F4D082]',
  support: 'text-[#8CB9E8] decoration-[#8CB9E8]/45 hover:text-[#B5D6F7]',
  ascendancy: 'text-[#D99B4E] decoration-[#D99B4E]/45 hover:text-[#F2BA72]',
  unique: 'text-[#CF6F32] decoration-[#CF6F32]/50 hover:text-[#EA8B4E]',
  keystone: 'text-[#C8B288] decoration-[#C8B288]/45 hover:text-[#E6D3AF]',
  class: 'text-[#E0B45A] decoration-[#E0B45A]/45 hover:text-[#F4D082]',
};

export function Poe2DbEntityLink({
  name,
  label,
  kind = 'skill',
  note,
  className = '',
}: Poe2DbEntityLinkProps) {
  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLSpanElement | null>(null);

  const dictionaryMatch = POE2_ENTITY_DICTIONARY.find((e) => e.name === name);
  const resolvedKind = dictionaryMatch?.kind ?? kind;
  const resolvedNote = note ?? dictionaryMatch?.note;

  const clearTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpen = () => {
    clearTimer();
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setOpenUpward(window.innerHeight - rect.bottom < 220 && rect.top > 220);
    }
    setOpen(true);
  };

  const handleCloseDelayed = () => {
    clearTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 180);
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const ruUrl = getPoe2DbUrl(name, 'ru');
  const usUrl = getPoe2DbUrl(name, 'us');
  const searchUrl = getPoe2DbSearchUrl(name, 'ru');

  return (
    <span
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={handleOpen}
      onMouseLeave={handleCloseDelayed}
      onFocus={handleOpen}
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
          handleCloseDelayed();
        }
      }}
    >
      <a
        href={ruUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-baseline gap-1 underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C89B3C] focus-visible:outline-offset-2 ${KIND_TEXT_COLORS[resolvedKind]} ${className}`}
        aria-label={`${name} — открыть на PoE2DB`}
      >
        <span>{label ?? name}</span>
      </a>

      {open && (
        <span
          role="dialog"
          aria-label={`PoE2DB карточка: ${name}`}
          onMouseEnter={handleOpen}
          onMouseLeave={handleCloseDelayed}
          className={`absolute left-0 z-50 w-72 sm:w-80 rounded-lg border border-[#C89B3C]/50 bg-[#12141A] p-3.5 text-left shadow-2xl shadow-black/80 ${
            openUpward ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
        >
          <span className="flex items-start justify-between gap-2 border-b border-[#26221C] pb-2">
            <span className="min-w-0">
              <span className="block text-[11px] font-medium text-[#9A9284]">
                {KIND_LABELS[resolvedKind]} · PoE2DB
              </span>
              <span className="block truncate font-display text-lg font-bold text-[#F3ECE0]">
                {name}
              </span>
            </span>
          </span>

          {resolvedNote && (
            <span className="mt-2 block text-xs leading-relaxed text-[#C9C1B2]">
              {resolvedNote}
            </span>
          )}

          <span className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#26221C] pt-2.5">
            <a
              href={ruUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-[#C89B3C]/60 bg-[#C89B3C]/15 px-2.5 py-1.5 text-xs font-semibold text-[#F1CF83] transition-colors hover:bg-[#C89B3C]/25 whitespace-nowrap shrink-0"
            >
              <span>PoE2DB (RU)</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={usUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-[#342E25] bg-[#181B22] px-2.5 py-1.5 text-xs font-medium text-[#D6CDBD] transition-colors hover:border-[#6A5A42] hover:text-white whitespace-nowrap shrink-0"
            >
              <span>EN</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={searchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs text-[#9A9284] transition-colors hover:text-[#E6E1D6] whitespace-nowrap shrink-0"
            >
              <Search className="h-3 w-3" aria-hidden="true" />
              <span>Поиск</span>
            </a>
          </span>
        </span>
      )}
    </span>
  );
}

export function EntityRichText({ text }: { text: string }) {
  const segments = tokenizeEntities(text, POE2_ENTITY_DICTIONARY);

  return (
    <>
      {segments.map((seg, idx) =>
        seg.type === 'entity' && seg.entity ? (
          <Poe2DbEntityLink
            key={`${seg.value}-${idx}`}
            name={seg.entity.name}
            kind={seg.entity.kind}
            note={seg.entity.note}
          />
        ) : (
          <span key={idx}>{seg.value}</span>
        ),
      )}
    </>
  );
}
