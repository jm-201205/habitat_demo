"use client";

import { useSyncExternalStore } from "react";
import { INITIAL_STATISTICS } from "@/data/statistics";
import { ImpactStatistic } from "@/types";

export const CMS_STATS_STORAGE_KEY = "hfhz_demo_cms_statistics";
const STATS_EVENT = "hfhz-demo-stats-updated";

let cachedRaw: string | null = null;
let cachedParsed: ImpactStatistic[] = INITIAL_STATISTICS;

function getSnapshot(): ImpactStatistic[] {
  try {
    const raw = window.localStorage.getItem(CMS_STATS_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = INITIAL_STATISTICS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as ImpactStatistic[];
    cachedParsed = Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_STATISTICS;
    return cachedParsed;
  } catch {
    return INITIAL_STATISTICS;
  }
}

function getServerSnapshot(): ImpactStatistic[] {
  return INITIAL_STATISTICS;
}

function subscribe(callback: () => void): () => void {
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(STATS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STATS_EVENT, handler);
  };
}

export function useDemoStats(): [ImpactStatistic[], (next: ImpactStatistic[]) => void] {
  const stats = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const updateStats = (next: ImpactStatistic[]) => {
    try {
      const serialized = JSON.stringify(next);
      window.localStorage.setItem(CMS_STATS_STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedParsed = next;
      window.dispatchEvent(new Event(STATS_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  return [stats, updateStats];
}
