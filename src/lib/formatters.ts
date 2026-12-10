import type { Offer, OfferStatus } from '../types/mall';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function formatCurrency(amount: number, currencySymbol = '₪'): string {
  if (!Number.isFinite(amount)) {
    return `0.00 ${currencySymbol}`;
  }
  const formatted = Number.isInteger(amount) ? amount.toString() : amount.toFixed(2);
  return `${formatted} ${currencySymbol}`;
}

export function calculateDiscountPercent(price: number, previousPrice?: number): number | null {
  if (!previousPrice || previousPrice <= 0 || price <= 0 || price >= previousPrice) {
    return null;
  }
  const percent = Math.round(((previousPrice - price) / previousPrice) * 100);
  return percent > 0 && percent < 100 ? percent : null;
}

export function getEffectiveOfferStatus(offer: Offer, now: Date = new Date()): OfferStatus {
  if (offer.status === 'draft') {
    return 'draft';
  }
  if (offer.status === 'expired') {
    return 'expired';
  }
  const todayStr = now.toISOString().slice(0, 10);
  if (offer.endDate && offer.endDate < todayStr) {
    return 'expired';
  }
  if (offer.status === 'scheduled') {
    return offer.startDate && offer.startDate <= todayStr ? 'published' : 'scheduled';
  }
  return offer.status;
}

export function isOfferPubliclyVisible(offer: Offer, now: Date = new Date()): boolean {
  return getEffectiveOfferStatus(offer, now) === 'published';
}

export function computeCountdown(targetIso: string, nowMs: number = Date.now()): CountdownParts | null {
  if (!targetIso) return null;
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) return null;
  const diff = targetMs - nowMs;
  if (diff <= 0) return null;

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

export function formatArabicDate(dateStr: string): string {
  if (!dateStr) return '';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  try {
    return new Intl.DateTimeFormat('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(parsed);
  } catch {
    return dateStr;
  }
}

export function formatOfferValidity(startDate: string, endDate: string): string {
  if (startDate === '2026-12-12' && endDate === '2026-12-12') {
    return 'السبت فقط · 12/12/2026';
  }
  if (startDate && endDate && startDate === endDate) {
    return `يوم واحد فقط · ${formatArabicDate(startDate)}`;
  }
  return `ساري حتى ${formatArabicDate(endDate)}`;
}

export function buildGoogleMapsEmbedUrl(query: string, coordinates?: string): string {
  const trimmedCoords = coordinates?.trim();
  if (trimmedCoords && /^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/.test(trimmedCoords)) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(trimmedCoords)}&z=16&output=embed`;
  }
  const target = query.trim() || 'بروقين وسط البلد';
  return `https://maps.google.com/maps?q=${encodeURIComponent(target)}&z=15&output=embed`;
}

export function buildGoogleMapsLink(directUrl: string, query: string, coordinates?: string): string {
  if (directUrl && directUrl.startsWith('https://')) {
    return directUrl;
  }
  const q = coordinates?.trim() || query.trim() || 'بروقين وسط البلد';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
