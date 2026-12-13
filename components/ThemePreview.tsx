"use client";

import { useEffect } from "react";

/** Lets you preview a colour theme with ?theme=terracotta (or teal / green) */
export default function ThemePreview() {
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("theme");
    if (t) document.documentElement.dataset.theme = t;
  }, []);
  return null;
}
