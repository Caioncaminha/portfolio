'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { HiMenu, HiX } from 'react-icons/hi';
import { useLanguage } from '@/context/language-context';
import { useActiveSection } from '@/hooks/use-active-section';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { LanguageToggle } from '@/components/ui/language-toggle';
import { cn } from '@/lib/utils';

// IDs de seção da home, na ordem da página.
const SECTION_IDS = ['home', 'impact', 'work', 'how-i-build', 'experience', 'contact'];

export function SiteHeader({ playerSlot }: { playerSlot?: React.ReactNode }) {
  const { dict } = useLanguage();
  const pathname = usePathname();
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Fora da home, os links levam de volta para a seção na home.
  const href = (id: string) => (!pathname || pathname === '/' ? `#${id}` : `/#${id}`);
  const links = [
    { id: 'work', label: dict.nav.work },
    { id: 'how-i-build', label: dict.nav.howIBuild },
    { id: 'experience', label: dict.nav.experience },
    { id: 'contact', label: dict.nav.contact },
  ];
  const themeLabels = { toLight: dict.ui.themeToLight, toDark: dict.ui.themeToDark };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 md:px-6">
        <a href={href('home')} className="font-semibold tracking-tight text-text hover:text-blue">
          Caio Caminha
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={href(l.id)}
              aria-current={active === l.id ? 'true' : undefined}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm transition-colors',
                active === l.id ? 'text-text' : 'text-text-2 hover:text-text',
              )}
            >
              {l.label}
              <span
                aria-hidden="true"
                className={cn('mx-auto mt-0.5 block h-px bg-blue transition-all', active === l.id ? 'w-full' : 'w-0')}
              />
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-1 md:flex">
            <LanguageToggle />
            <ThemeToggle labels={themeLabels} />
          </div>
          {playerSlot}
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.ui.menuClose : dict.ui.menuOpen}
            className="rounded-md p-2 text-text md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue"
          >
            {open ? <HiX size={22} /> : <HiMenu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border bg-bg px-4 pb-4 pt-2 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={href(l.id)}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={cn('block py-2.5 text-base', active === l.id ? 'text-text' : 'text-text-2')}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center gap-2 border-t border-border pt-3">
            <LanguageToggle />
            <ThemeToggle labels={themeLabels} />
          </div>
        </nav>
      )}
    </header>
  );
}
