"use client";

import { Menu } from "@base-ui/react/menu";
import { ChevronDown } from "lucide-react";
import Link from "@/components/ui/site-link";
import type { NavigationItem } from "@/types/navigation";

export default function DesktopProgramMenu({ item, active, pathname }: {
  item: NavigationItem;
  active: boolean;
  pathname: string;
}) {
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-current={active ? "page" : undefined}
        data-active={active}
        className="group island-link"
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
            {item.children?.map((child) => (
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
