"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "@/components/ui/site-link";
import { usePathname } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Menu } from "@base-ui/react/menu";
import { ArrowUpRight, ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Wordmark } from "@/components/layout/wordmark";
import { navigationItems, partnerLink } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { isCurrentPath } from "@/lib/navigation";
import type { NavigationItem } from "@/types/navigation";

const desktopLinkClass = "group island-link";

function DesktopNavigation({ pathname }: { pathname: string }) {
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
            const active = isCurrentPath(pathname, item.href) || (pathname === "/for-schools" && item.href === "/for-institutions");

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

            return (
              <li key={item.href}>
                <Menu.Root>
                  <Menu.Trigger
                    aria-current={active ? "page" : undefined}
                    data-active={active}
                    className={desktopLinkClass}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-base group-data-[popup-open]:rotate-180"
                    />
                  </Menu.Trigger>
                  <Menu.Portal>
                    <Menu.Positioner
                      align="start"
                      sideOffset={10}
                      className="z-[70] outline-none"
                    >
                      <Menu.Popup className="min-w-72 rounded-3xl border border-border bg-ocean p-2 text-cloud shadow-overlay transition-[opacity,transform] duration-fast data-starting-style:-translate-y-1 data-starting-style:opacity-0 data-ending-style:-translate-y-1 data-ending-style:opacity-0">
                        <DropdownLink
                          href={item.href}
                          label="Programs overview"
                          description="View all learning pathways."
                          pathname={pathname}
                        />
                        {item.children.map((child) => (
                          <DropdownLink
                            key={child.href}
                            href={child.href}
                            label={child.label}
                            description={child.description}
                            pathname={pathname}
                          />
                        ))}
                      </Menu.Popup>
                    </Menu.Positioner>
                  </Menu.Portal>
                </Menu.Root>
              </li>
            );
          })}
        </ul>
      </nav>
      <Link
        href={partnerLink.href}
        aria-current={isCurrentPath(pathname, partnerLink.href) ? "page" : undefined}
        className={cn(buttonVariants({ variant: "partnership", size: "default" }), "island-cta rounded-full")}
      >
        {partnerLink.label} <ArrowUpRight aria-hidden="true" />
      </Link>
    </div>
  );
}

function DropdownLink({
  href,
  label,
  description,
  pathname,
}: {
  href: string;
  label: string;
  description?: string;
  pathname: string;
}) {
  const active = pathname === href;

  return (
    <Menu.LinkItem
      closeOnClick
      href={href}
      render={<Link href={href} />}
      aria-current={active ? "page" : undefined}
      data-active={active}
      className="flex cursor-pointer flex-col border-l-2 border-transparent px-4 py-3 outline-none transition-colors duration-fast data-[highlighted]:border-royal data-[highlighted]:bg-royal/10 data-[active=true]:border-royal"
    >
      <span className="font-heading text-sm font-medium text-cloud">{label}</span>
      {description ? (
        <span className="mt-1 text-caption text-muted-foreground">{description}</span>
      ) : null}
    </Menu.LinkItem>
  );
}

function MobileNavigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const closeAtDesktop = () => {
      if (media.matches) {
        setProgramsOpen(false);
        setOpen(false);
      }
    };

    media.addEventListener("change", closeAtDesktop);
    return () => media.removeEventListener("change", closeAtDesktop);
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setProgramsOpen(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger
        aria-label="Open navigation menu"
        className="inline-flex size-11 items-center justify-center rounded-full bg-ice text-ocean transition-colors duration-base hover:border-royal min-[1024px]:hidden"
      >
        <MenuIcon aria-hidden="true" className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-ocean/80 transition-opacity duration-base data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 z-[60] flex justify-end">
          <Dialog.Popup className="mobile-sheet h-dvh w-[min(94vw,26rem)] rounded-l-3xl overflow-y-auto bg-cloud text-ocean shadow-overlay transition-[transform,opacity] duration-base ease-emphasized data-starting-style:translate-x-full data-ending-style:translate-x-full">
            <div className="flex min-h-20 items-center justify-between border-b border-border px-6">
              <Dialog.Title className="sr-only">Navigation</Dialog.Title>
              <Wordmark />
              <Dialog.Close
                aria-label="Close navigation menu"
                className="inline-flex size-11 items-center justify-center rounded-full bg-ice transition-colors duration-base hover:border-royal"
              >
                <X aria-hidden="true" className="size-5" />
              </Dialog.Close>
            </div>
            <Dialog.Description className="sr-only">
              Navigate to Intellion Tech pages and learning programs.
            </Dialog.Description>

            <nav aria-label="Mobile navigation" className="px-6 py-6">
              <ul>
                {navigationItems.map((item) => (
                  <MobileNavigationItem
                    key={item.href}
                    item={item}
                    pathname={pathname}
                    programsOpen={programsOpen}
                    onTogglePrograms={() => setProgramsOpen((current) => !current)}
                    onNavigate={() => handleOpenChange(false)}
                  />
                ))}
              </ul>
              <Link
                href={partnerLink.href}
                onClick={() => handleOpenChange(false)}
                className={cn(buttonVariants({ variant: "partnership", size: "lg" }), "mt-8 w-full rounded-full")}
              >
                {partnerLink.label} <ArrowUpRight aria-hidden="true" />
              </Link>
              <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-slate-600">
                Practical AI and robotics training for educational institutions.
              </p>
            </nav>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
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
  const active = isCurrentPath(pathname, item.href) || (pathname === "/for-schools" && item.href === "/for-institutions");
  const linkClass = cn(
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
        className={cn(linkClass, "w-full text-left")}
      >
        {item.label}
        <ChevronDown
          aria-hidden="true"
          className={cn(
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
      className={cn(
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
