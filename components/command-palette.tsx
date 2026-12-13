'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Command } from 'cmdk';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Moon, Sun } from 'lucide-react';
import { navItems } from '@/data/site';

/**
 * Keyboard command palette (Cmd/Ctrl + K): jump to sections, toggle theme.
 */
export function CommandPalette({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  // Global key listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, setOpen]);

  const go = (id: string) => {
    setOpen(false);
    // The page is a single scroll; navigate to the anchor.
    router.push(`#${id}`);
  };

  const isDark = resolvedTheme === 'dark';

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="top-[20%] max-w-lg gap-0 p-0 translate-y-0">
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <Command label="Command palette">
          <Command.Input
            autoFocus
            placeholder="Jump to section or toggle theme…"
            className="h-12 w-full border-b border-line bg-transparent px-4 text-sm outline-none"
          />
          <Command.List className="max-h-64 overflow-y-auto p-2">
            <Command.Empty className="px-3 py-6 text-center text-sm text-muted">
              No results found.
            </Command.Empty>
            <Command.Group heading="Sections" className="px-1 py-1">
              {navItems.map((item) => (
                <Command.Item
                  key={item.id}
                  value={`go to ${item.label}`}
                  onSelect={() => go(item.id)}
                  className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-sm aria-selected:bg-muted/15"
                >
                  {item.label}
                  <span className="font-mono-label text-muted">{item.number}</span>
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Theme" className="px-1 py-1">
              <Command.Item
                value="toggle theme dark light"
                onSelect={() => {
                  setOpen(false);
                  setTheme(isDark ? 'light' : 'dark');
                }}
                className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-sm aria-selected:bg-muted/15"
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
                Toggle theme
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
