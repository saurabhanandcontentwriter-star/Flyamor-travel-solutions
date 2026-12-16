"use client";

import type { MouseEvent, ReactNode } from "react";

export default function CleanScrollLink({ target, children }: { target: string; children: ReactNode }) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return <a href={`/#${target}`} onClick={handleClick}>{children}</a>;
}
