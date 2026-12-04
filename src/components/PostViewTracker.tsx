"use client";

import { useEffect } from "react";

export function PostViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    fetch("/api/posts/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    }).catch(() => {});
  }, [slug]);

  return null;
}
