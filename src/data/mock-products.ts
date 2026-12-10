import type { Product } from '../types/mall';
import { OPENING_FLYERS } from './opening-flyers';

export const INITIAL_PRODUCTS: Product[] = OPENING_FLYERS.map((flyer, index) => ({
  id: `prod-${index + 1}`,
  name: flyer.title,
  description: flyer.description,
  price: flyer.price,
  weightOrSize: flyer.weightOrSize,
  categoryId: flyer.categoryId,
  image: flyer.image,
  artworkKey: flyer.artworkKey,
  published: true,
  displayOrder: index + 1,
  createdAt: `2026-12-10T${String(8 + Math.floor(index / 10)).padStart(2, '0')}:${String((index * 5) % 60).padStart(2, '0')}:00Z`,
}));
