"use client";

import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "@/components/ui/site-link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { Wordmark } from "@/components/layout/wordmark";
import { navigationItems, partnerLink } from "@/config/navigation";
import { cx } from "class-variance-authority";
import { isCurrentPath } from "@/lib/navigation";
import type { NavigationItem } from "@/types/navigation";

const DesktopProgramMenu = lazy(() => import("./desktop-program-menu"));
const desktopLinkClass = "group island-link";

function DesktopNavigation({ pathname }: { pathname: string }) {
  // Keep a working server-rendered link until the desktop dropdown is available.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const width = matchMedia("(min-width: 64rem)");
    const sync = () => setWide(width.matches);
    sync();
    width.addEventListener("change", sync);
    return () => width.removeEventListener("change", sync);
  }, []);
  const nav = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const menu = nav.current!;
    const align = () => {
      const active = menu.querySelector<HTMLElement>('[data-active=true]');
      menu.style.setProperty("--indicator-width", active ? active.offsetWidth * .62 + "px" : "0px");
      if (active) menu.style.setProperty("--indicator-left", active.offsetLeft + active.offsetWidth * .19 + "px");
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(menu);
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <div className="island-links">
      <nav ref={nav} aria-label="Primary navigation">
        <ul className="flex items-center gap-1">
          {navigationItems.map((item) => {
            const active = isCurrentPath(pathname, item.href);

            if (!("children" in item)) {
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    data-active={active}
                    className={desktopLinkClass}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            const overview = (
              <Link href={item.href} className={desktopLinkClass} data-active={active}
                aria-current={active ? "page" : undefined}>
                {item.label}<ChevronDown className="size-3.5" aria-hidden="true" />
              </Link>
            );
            return (
              <li key={item.href}>
                {wide ? (
                  <Suspense fallback={overview}>
                    <DesktopProgramMenu item={item} pathname={pathname} active={active} />
                  </Suspense>
                ) : overview}
              </li>
            );
          })}
        </ul>
      </nav>
      <Link
        href={partnerLink.href}
        aria-current={isCurrentPath(pathname, partnerLink.href) ? "page" : undefined}
        className={cx(buttonVariants({ variant: "partnership", size: "default" }), "island-cta rounded-full")}
      >
        {partnerLink.label} <ArrowUpRight aria-hidden="true" />
      </Link>
    </div>
  );
}

function MobileNavigation({ pathname }: { pathname: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);

  // Mount once on first use. Keep the links visible during the slide out.
  useLayoutEffect(() => {
    if (mounted) dialog.current?.showModal();
  }, [mounted]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const closeAtDesktop = () => {
      if (media.matches) {
        dialog.current?.close();
      }
    };

    media.addEventListener("change", closeAtDesktop);
    return () => media.removeEventListener("change", closeAtDesktop);
  }, []);

  const close = () => dialog.current?.close();
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls="mobile-navigation"
        onClick={() => mounted ? dialog.current?.showModal() : setMounted(true)}
        aria-label="Open navigation menu"
        className="inline-flex size-11 items-center justify-center rounded-full bg-ice text-ocean transition-colors duration-base hover:border-royal min-[1024px]:hidden"
      >
        <MenuIcon aria-hidden="true" className="size-5" />
      </button>
      <dialog
        ref={dialog}
        id="mobile-navigation"
        aria-label="Navigation"
        onClose={() => setProgramsOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) close();
        }}
        className="mobile-sheet h-dvh w-[min(94vw,26rem)] rounded-l-3xl overflow-y-auto bg-cloud text-ocean shadow-overlay"
      >
        {mounted && (
          <>
            <div className="flex min-h-20 items-center justify-between border-b border-border px-6">
              <Wordmark />
              <button
                type="button"
                onClick={close}
                aria-label="Close navigation menu"
                className="inline-flex size-11 items-center justify-center rounded-full bg-ice transition-colors duration-base hover:border-royal"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="px-6 py-6">
              <ul>
                {navigationItems.map((item) => (
                  <MobileNavigationItem
                    key={item.href}
                    item={item}
                    pathname={pathname}
                    programsOpen={programsOpen}
                    onTogglePrograms={() => setProgramsOpen((current) => !current)}
                    onNavigate={close}
                  />
                ))}
              </ul>
              <Link
                href={partnerLink.href}
                onClick={close}
                className={cx(buttonVariants({ variant: "partnership", size: "lg" }), "mt-8 w-full rounded-full")}
              >
                {partnerLink.label} <ArrowUpRight aria-hidden="true" />
              </Link>
              <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-slate-600">
                Practical AI and robotics training for educational institutions.
              </p>
            </nav>
          </>
        )}
      </dialog>
    </>
  );
}

function MobileNavigationItem({
  item,
  pathname,
  programsOpen,
  onTogglePrograms,
  onNavigate,
}: {
  item: NavigationItem;
  pathname: string;
  programsOpen: boolean;
  onTogglePrograms: () => void;
  onNavigate: () => void;
}) {
  const active = isCurrentPath(pathname, item.href);
  const linkClass = cx(
    "flex min-h-14 items-center justify-between border-b border-slate-200 py-3 font-heading text-xl font-medium tracking-tight transition-colors hover:text-royal",
    active && "text-royal",
  );

  if (!item.children) {
    return (
      <li>
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          onClick={onNavigate}
          className={linkClass}
        >
          {item.label}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        aria-current={active ? "page" : undefined}
        aria-expanded={programsOpen}
        aria-controls="mobile-programs-menu"
        onClick={onTogglePrograms}
        className={cx(linkClass, "w-full text-left")}
      >
        {item.label}
        <ChevronDown
          aria-hidden="true"
          className={cx(
            "size-4 transition-transform duration-base",
            programsOpen && "rotate-180",
          )}
        />
      </button>
      <div id="mobile-programs-menu" hidden={!programsOpen}>
        <ul className="mt-2 rounded-2xl bg-ice px-4 py-1">
          <li>
            <MobileSubmenuLink
              href={item.href}
              label="Programs overview"
              pathname={pathname}
              onNavigate={onNavigate}
            />
          </li>
          {item.children.map((child) => (
            <li key={child.href}>
              <MobileSubmenuLink
                href={child.href}
                label={child.label}
                pathname={pathname}
                onNavigate={onNavigate}
              />
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileSubmenuLink({
  href,
  label,
  pathname,
  onNavigate,
}: {
  href: string;
  label: string;
  pathname: string;
  onNavigate: () => void;
}) {
  const active = pathname === href;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={cx(
        "flex min-h-12 items-center py-2 text-base transition-colors hover:text-royal",
        active && "text-royal font-semibold",
      )}
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("pageshow", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", onScroll);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header data-scrolled={isScrolled} className="nav-island" data-theme="light">
      <Link href="/" aria-label="Intellion Tech home" className="island-brand">
        <Wordmark />
      </Link>
      <DesktopNavigation pathname={pathname} />
      <MobileNavigation pathname={pathname} />
    </header>
  );
}
