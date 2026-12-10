import type {
  AdminUser,
  Category,
  ContactMessage,
  GalleryItem,
  HomeSectionId,
  HomepageConfig,
  MallInfo,
  MallStoreState,
  MediaAsset,
  MessageStatus,
  Offer,
  Product,
  SiteSettings,
  Testimonial,
} from '../types/mall';
import { isOfferPubliclyVisible } from './formatters';

export type MallAction =
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: string }
  | { type: 'BULK_TOGGLE_PRODUCTS'; payload: { ids: string[]; published: boolean } }
  | { type: 'BULK_DELETE_PRODUCTS'; payload: string[] }
  | { type: 'ADD_OFFER'; payload: Offer }
  | { type: 'UPDATE_OFFER'; payload: Offer }
  | { type: 'DELETE_OFFER'; payload: string }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'ADD_MEDIA'; payload: MediaAsset }
  | { type: 'UPDATE_MEDIA'; payload: MediaAsset }
  | { type: 'DELETE_MEDIA'; payload: string }
  | { type: 'ADD_GALLERY'; payload: GalleryItem }
  | { type: 'UPDATE_GALLERY'; payload: GalleryItem }
  | { type: 'DELETE_GALLERY'; payload: string }
  | { type: 'ADD_TESTIMONIAL'; payload: Testimonial }
  | { type: 'UPDATE_TESTIMONIAL'; payload: Testimonial }
  | { type: 'DELETE_TESTIMONIAL'; payload: string }
  | { type: 'SUBMIT_MESSAGE'; payload: ContactMessage }
  | { type: 'UPDATE_MESSAGE_STATUS'; payload: { id: string; status: MessageStatus } }
  | { type: 'DELETE_MESSAGE'; payload: string }
  | { type: 'UPDATE_HOMEPAGE'; payload: HomepageConfig }
  | { type: 'REORDER_HOME_SECTION'; payload: { sectionId: HomeSectionId; direction: 'up' | 'down' } }
  | { type: 'TOGGLE_HOME_SECTION'; payload: HomeSectionId }
  | { type: 'UPDATE_MALL_INFO'; payload: MallInfo }
  | { type: 'UPDATE_SITE_SETTINGS'; payload: SiteSettings }
  | { type: 'ADD_USER'; payload: AdminUser }
  | { type: 'UPDATE_USER'; payload: AdminUser }
  | { type: 'DELETE_USER'; payload: string }
  | { type: 'RESET_STORE'; payload: MallStoreState };

function appendLog(state: MallStoreState, action: string, target: string, actor = 'الإدارة'): MallStoreState['activityLogs'] {
  const newLog = {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    action,
    target,
    timestamp: new Date().toISOString(),
    actor,
  };
  return [newLog, ...state.activityLogs].slice(0, 20);
}

export function mallReducer(state: MallStoreState, action: MallAction): MallStoreState {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [action.payload, ...state.products],
        activityLogs: appendLog(state, 'إضافة منتج', action.payload.name),
      };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((p) => (p.id === action.payload.id ? action.payload : p)),
        activityLogs: appendLog(state, 'تعديل منتج', action.payload.name),
      };
    case 'DELETE_PRODUCT': {
      const target = state.products.find((p) => p.id === action.payload);
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
        activityLogs: appendLog(state, 'حذف منتج', target?.name ?? action.payload),
      };
    }
    case 'BULK_TOGGLE_PRODUCTS':
      return {
        ...state,
        products: state.products.map((p) =>
          action.payload.ids.includes(p.id) ? { ...p, published: action.payload.published } : p
        ),
        activityLogs: appendLog(
          state,
          action.payload.published ? 'نشر منتجات محددة' : 'إخفاء منتجات محددة',
          `${action.payload.ids.length} منتج`
        ),
      };
    case 'BULK_DELETE_PRODUCTS':
      return {
        ...state,
        products: state.products.filter((p) => !action.payload.includes(p.id)),
        activityLogs: appendLog(state, 'حذف جماعي للمنتجات', `${action.payload.length} منتج`),
      };
    case 'ADD_OFFER':
      return {
        ...state,
        offers: [action.payload, ...state.offers],
        activityLogs: appendLog(state, 'إضافة عرض جديد', action.payload.title),
      };
    case 'UPDATE_OFFER':
      return {
        ...state,
        offers: state.offers.map((o) => (o.id === action.payload.id ? action.payload : o)),
        activityLogs: appendLog(state, 'تحديث عرض', action.payload.title),
      };
    case 'DELETE_OFFER': {
      const target = state.offers.find((o) => o.id === action.payload);
      return {
        ...state,
        offers: state.offers.filter((o) => o.id !== action.payload),
        activityLogs: appendLog(state, 'حذف عرض', target?.title ?? action.payload),
      };
    }
    case 'ADD_CATEGORY':
      return {
        ...state,
        categories: [...state.categories, action.payload],
        activityLogs: appendLog(state, 'إضافة قسم', action.payload.name),
      };
    case 'UPDATE_CATEGORY':
      return {
        ...state,
        categories: state.categories.map((c) => (c.id === action.payload.id ? action.payload : c)),
        activityLogs: appendLog(state, 'تعديل قسم', action.payload.name),
      };
    case 'DELETE_CATEGORY': {
      const target = state.categories.find((c) => c.id === action.payload);
      return {
        ...state,
        categories: state.categories.filter((c) => c.id !== action.payload),
        activityLogs: appendLog(state, 'حذف قسم', target?.name ?? action.payload),
      };
    }
    case 'ADD_MEDIA':
      return {
        ...state,
        media: [action.payload, ...state.media],
        activityLogs: appendLog(state, 'رفع صورة للمكتبة', action.payload.name),
      };
    case 'UPDATE_MEDIA':
      return {
        ...state,
        media: state.media.map((m) => (m.id === action.payload.id ? action.payload : m)),
        activityLogs: appendLog(state, 'تحديث بيانات صورة', action.payload.name),
      };
    case 'DELETE_MEDIA': {
      const target = state.media.find((m) => m.id === action.payload);
      return {
        ...state,
        media: state.media.filter((m) => m.id !== action.payload),
        activityLogs: appendLog(state, 'حذف صورة من المكتبة', target?.name ?? action.payload),
      };
    }
    case 'ADD_GALLERY':
      return {
        ...state,
        gallery: [action.payload, ...state.gallery],
        activityLogs: appendLog(state, 'إضافة صورة للمعرض', action.payload.title),
      };
    case 'UPDATE_GALLERY':
      return {
        ...state,
        gallery: state.gallery.map((g) => (g.id === action.payload.id ? action.payload : g)),
        activityLogs: appendLog(state, 'تعديل صورة بالمعرض', action.payload.title),
      };
    case 'DELETE_GALLERY': {
      const target = state.gallery.find((g) => g.id === action.payload);
      return {
        ...state,
        gallery: state.gallery.filter((g) => g.id !== action.payload),
        activityLogs: appendLog(state, 'حذف صورة من المعرض', target?.title ?? action.payload),
      };
    }
    case 'ADD_TESTIMONIAL':
      return {
        ...state,
        testimonials: [action.payload, ...state.testimonials],
        activityLogs: appendLog(state, 'إضافة تقييم عميل', action.payload.authorName),
      };
    case 'UPDATE_TESTIMONIAL':
      return {
        ...state,
        testimonials: state.testimonials.map((t) => (t.id === action.payload.id ? action.payload : t)),
        activityLogs: appendLog(state, 'تحديث تقييم عميل', action.payload.authorName),
      };
    case 'DELETE_TESTIMONIAL': {
      const target = state.testimonials.find((t) => t.id === action.payload);
      return {
        ...state,
        testimonials: state.testimonials.filter((t) => t.id !== action.payload),
        activityLogs: appendLog(state, 'حذف تقييم عميل', target?.authorName ?? action.payload),
      };
    }
    case 'SUBMIT_MESSAGE':
      return {
        ...state,
        messages: [action.payload, ...state.messages],
        activityLogs: appendLog(state, 'رسالة تواصل جديدة', action.payload.subject, action.payload.name),
      };
    case 'UPDATE_MESSAGE_STATUS':
      return {
        ...state,
        messages: state.messages.map((m) =>
          m.id === action.payload.id ? { ...m, status: action.payload.status } : m
        ),
        activityLogs: appendLog(state, 'تحديث حالة رسالة', action.payload.id),
      };
    case 'DELETE_MESSAGE':
      return {
        ...state,
        messages: state.messages.filter((m) => m.id !== action.payload),
        activityLogs: appendLog(state, 'حذف رسالة', action.payload),
      };
    case 'UPDATE_HOMEPAGE':
      return {
        ...state,
        homepage: action.payload,
        activityLogs: appendLog(state, 'تحديث الصفحة الرئيسية', 'تعديل المحتوى والتخطيط'),
      };
    case 'REORDER_HOME_SECTION': {
      const order = [...state.homepage.sectionOrder];
      const idx = order.indexOf(action.payload.sectionId);
      if (idx === -1) return state;
      const swapIdx = action.payload.direction === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= order.length) return state;
      [order[idx], order[swapIdx]] = [order[swapIdx], order[idx]];
      return {
        ...state,
        homepage: { ...state.homepage, sectionOrder: order },
        activityLogs: appendLog(state, 'إعادة ترتيب أقسام الرئيسية', action.payload.sectionId),
      };
    }
    case 'TOGGLE_HOME_SECTION': {
      const hidden = state.homepage.hiddenSections;
      const nextHidden = hidden.includes(action.payload)
        ? hidden.filter((id) => id !== action.payload)
        : [...hidden, action.payload];
      return {
        ...state,
        homepage: { ...state.homepage, hiddenSections: nextHidden },
        activityLogs: appendLog(state, 'تغيير ظهور قسم بالرئيسية', action.payload),
      };
    }
    case 'UPDATE_MALL_INFO':
      return {
        ...state,
        mallInfo: action.payload,
        activityLogs: appendLog(state, 'تحديث معلومات المول', action.payload.nameAr),
      };
    case 'UPDATE_SITE_SETTINGS':
      return {
        ...state,
        siteSettings: action.payload,
        activityLogs: appendLog(state, 'تحديث إعدادات الموقع', action.payload.seoTitle),
      };
    case 'ADD_USER':
      return {
        ...state,
        users: [...state.users, action.payload],
        activityLogs: appendLog(state, 'إضافة مستخدم إداري', action.payload.name),
      };
    case 'UPDATE_USER':
      return {
        ...state,
        users: state.users.map((u) => (u.id === action.payload.id ? action.payload : u)),
        activityLogs: appendLog(state, 'تعديل صلاحيات مستخدم', action.payload.name),
      };
    case 'DELETE_USER':
      return {
        ...state,
        users: state.users.filter((u) => u.id !== action.payload),
        activityLogs: appendLog(state, 'إزالة مستخدم إداري', action.payload),
      };
    case 'RESET_STORE':
      return action.payload;
    default:
      return state;
  }
}

export function getPublishedOffers(offers: Offer[], categoryId = 'all', sortBy: 'newest' | 'discount' | 'price_asc' = 'newest', now = new Date()): Offer[] {
  const visible = offers.filter((offer) => {
    if (!isOfferPubliclyVisible(offer, now)) return false;
    if (categoryId !== 'all' && offer.categoryId !== categoryId) return false;
    return true;
  });

  return [...visible].sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'discount') {
      const da = a.previousPrice && a.previousPrice > a.price ? (a.previousPrice - a.price) / a.previousPrice : 0;
      const db = b.previousPrice && b.previousPrice > b.price ? (b.previousPrice - b.price) / b.previousPrice : 0;
      return db - da;
    }
    return a.displayOrder - b.displayOrder || b.createdAt.localeCompare(a.createdAt);
  });
}

export function getDashboardStats(state: MallStoreState, now = new Date()) {
  const publishedOffers = state.offers.filter((o) => isOfferPubliclyVisible(o, now));
  const unpublishedOffers = state.offers.filter((o) => !isOfferPubliclyVisible(o, now));
  const unreadMessages = state.messages.filter((m) => m.status === 'new').length;
  return {
    totalProducts: state.products.length,
    totalCategories: state.categories.length,
    publishedOffersCount: publishedOffers.length,
    unpublishedOffersCount: unpublishedOffers.length,
    galleryCount: state.gallery.length,
    messagesCount: state.messages.length,
    unreadMessages,
    latestUpdatesCount: state.activityLogs.length,
  };
}
