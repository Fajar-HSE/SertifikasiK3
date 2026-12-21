import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type Item = { href: string; label: string };

interface Props {
  items: Item[];
  extra: Item[];
  current: string;
  ctaHref: string;
  ctaLabel: string;
  ctaExternal: boolean;
}

export default function MobileMenu({ items, extra, current, ctaHref, ctaLabel, ctaExternal }: Props) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          className="menu-trigger inline-flex h-10 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Buka menu navigasi"
        >
          <Menu className="size-4" aria-hidden="true" />
          Menu
        </button>
      </SheetTrigger>
      <SheetContent data-lenis-prevent>
        <SheetHeader>
          <SheetTitle>Navigasi</SheetTitle>
          <SheetDescription>Tautan utama situs SertifikasiK3.</SheetDescription>
        </SheetHeader>
        <nav aria-label="Navigasi seluler" className="mt-8 flex flex-1 flex-col overflow-y-auto">
          {items.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={current.startsWith(item.href) ? "page" : undefined}
              className="grid grid-cols-[2.2rem_1fr] items-baseline border-t border-base-300 py-4 font-display text-3xl font-medium tracking-tight text-ink no-underline hover:text-primary aria-[current=page]:text-primary"
            >
              <span className="text-xs font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
              {item.label}
            </a>
          ))}
          <div className="mt-auto border-t border-base-300 pt-4">
            {extra.map((item) => (
              <a key={item.href} href={item.href} className="block py-2 text-[0.95rem] text-ink-soft no-underline hover:text-ink hover:underline">
                {item.label}
              </a>
            ))}
          </div>
        </nav>
        <a
          href={ctaHref}
          rel={ctaExternal ? "noopener" : undefined}
          target={ctaExternal ? "_blank" : undefined}
          className="btn btn-signal mt-4 h-12 w-full"
        >
          {ctaLabel}
        </a>
      </SheetContent>
    </Sheet>
  );
}
