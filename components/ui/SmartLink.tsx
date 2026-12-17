"use client";

import NextLink from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useSite } from "@/components/chrome/SiteProvider";

type Props = ComponentProps<typeof NextLink>;

/**
 * Internal navigation that plays the studio's curtain transition. Falls back to
 * a plain link for modified clicks, new tabs and external URLs.
 */
export default function SmartLink({ href, onClick, ...rest }: Props) {
  const { navigate } = useSite();
  const url = typeof href === "string" ? href : href.pathname ?? "";
  const internal = url.startsWith("/") && !rest.target;

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!internal || e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(url);
  };

  return <NextLink href={href} onClick={handle} {...rest} />;
}
