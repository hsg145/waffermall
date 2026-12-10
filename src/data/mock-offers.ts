import type { Offer } from '../types/mall';
import { OPENING_FLYERS } from './opening-flyers';

export const INITIAL_OFFERS: Offer[] = OPENING_FLYERS.map((flyer, index) => ({
  id: `offer-${index + 1}`,
  productId: `prod-${index + 1}`,
  title: flyer.title,
  description: flyer.description,
  weightOrSize: flyer.weightOrSize,
  price: flyer.price,
  startDate: '2026-12-12',
  endDate: '2026-12-12',
  terms: 'يسري العرض ليوم واحد فقط — يوم السبت 12/12/2026 (يوم الافتتاح الكبير) داخل وفّر معنا مول — بروقين - وسط البلد حتى نفاذ الكمية.',
  categoryId: flyer.categoryId,
  image: flyer.image,
  artworkKey: flyer.artworkKey,
  featured: flyer.featured,
  displayOrder: index + 1,
  status: 'published',
  createdAt: `2026-12-10T${String(9 + Math.floor(index / 10)).padStart(2, '0')}:${String((index * 4) % 60).padStart(2, '0')}:00Z`,
}));
