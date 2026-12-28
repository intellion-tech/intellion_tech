import Link from "next/link";
import type { ComponentPropsWithRef } from "react";

type SiteLinkProps = ComponentPropsWithRef<"a"> & { href: string };

// A browser extension can interrupt the Next dev server's update stream and
// leave client navigations pending. Full document requests don't use it.
// Keep Next's hash history and normal production transitions.
export default function SiteLink({ href, ...props }: SiteLinkProps) {
  if (process.env.NODE_ENV === "development" && href.startsWith("/")) {
    return <a href={href} {...props} />;
  }
  return <Link href={href} {...props} />;
}
