import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function resolvePublicAsset(path: string): string {
  const clean = path.replace(/^(\.\/|\/)+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
