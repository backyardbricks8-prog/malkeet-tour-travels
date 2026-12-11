import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

function getTodayIsoSnapshot(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYearSnapshot(): string {
  return String(new Date().getFullYear());
}

export function useClientToday(): string {
  return useSyncExternalStore(subscribe, getTodayIsoSnapshot, () => '');
}

export function useClientYear(): string {
  return useSyncExternalStore(subscribe, getYearSnapshot, () => '2026');
}
