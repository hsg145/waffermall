import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'الاسم مطلوب (حرفان على الأقل)')
    .max(80, 'الاسم طويل جداً'),
  phone: z
    .string()
    .trim()
    .min(7, 'رقم الهاتف غير صالح')
    .max(20, 'رقم الهاتف طويل جداً')
    .regex(/^[+\d\s()-]{7,20}$/, 'يرجى إدخال رقم هاتف صحيح'),
  subject: z
    .string()
    .trim()
    .min(3, 'الموضوع مطلوب (3 أحرف على الأقل)')
    .max(120, 'الموضوع طويل جداً'),
  message: z
    .string()
    .trim()
    .min(10, 'الرسالة يجب أن تحتوي على 10 أحرف على الأقل')
    .max(1500, 'الرسالة طويلة جداً'),
});

export const productFormSchema = z.object({
  name: z.string().trim().min(2, 'اسم المنتج مطلوب').max(120, 'الاسم طويل جداً'),
  description: z.string().trim().min(5, 'وصف المنتج مطلوب').max(600, 'الوصف طويل جداً'),
  price: z.number({ message: 'يرجى إدخال سعر صحيح' }).positive('السعر يجب أن يكون أكبر من صفر'),
  previousPrice: z.number().nonnegative().optional(),
  weightOrSize: z.string().trim().min(1, 'الحجم أو الوزن مطلوب'),
  categoryId: z.string().trim().min(1, 'يرجى اختيار القسم'),
  image: z.string().trim().min(1, 'صورة المنتج مطلوبة'),
  published: z.boolean(),
  displayOrder: z.number().int().min(0),
});

export const offerFormSchema = z
  .object({
    title: z.string().trim().min(2, 'عنوان العرض مطلوب').max(140, 'العنوان طويل جداً'),
    description: z.string().trim().min(5, 'وصف العرض مطلوب').max(600, 'الوصف طويل جداً'),
    weightOrSize: z.string().trim().min(1, 'الوزن أو العبوة مطلوبة'),
    price: z.number({ message: 'يرجى إدخال سعر العرض' }).positive('سعر العرض يجب أن يكون أكبر من صفر'),
    previousPrice: z.number().nonnegative().optional(),
    startDate: z.string().trim().min(10, 'تاريخ بداية العرض مطلوب'),
    endDate: z.string().trim().min(10, 'تاريخ نهاية العرض مطلوب'),
    terms: z.string().trim().min(3, 'شروط العرض مطلوبة'),
    categoryId: z.string().trim().min(1, 'يرجى اختيار القسم'),
    image: z.string().trim().min(1, 'صورة العرض مطلوبة'),
    featured: z.boolean(),
    displayOrder: z.number().int().min(0),
    status: z.enum(['draft', 'published', 'scheduled', 'expired']),
  })
  .refine((data) => !data.previousPrice || data.previousPrice === 0 || data.previousPrice > data.price, {
    message: 'السعر السابق يجب أن يكون أعلى من سعر العرض الحالي',
    path: ['previousPrice'],
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: 'تاريخ انتهاء العرض يجب أن يكون بعد أو يساوي تاريخ البداية',
    path: ['endDate'],
  });

export const categoryFormSchema = z.object({
  name: z.string().trim().min(2, 'اسم القسم مطلوب').max(80, 'الاسم طويل جداً'),
  slug: z
    .string()
    .trim()
    .min(2, 'المعرّف مطلوب')
    .regex(/^[a-z0-9-]+$/, 'المعرّف يجب أن يحتوي على أحرف إنجليزية صغيرة وأرقام وشرطة فقط'),
  description: z.string().trim().min(5, 'وصف القسم مطلوب').max(400, 'الوصف طويل جداً'),
  image: z.string().trim().min(1, 'صورة القسم مطلوبة'),
  displayOrder: z.number().int().min(0),
  visible: z.boolean(),
});


export function extractZodErrors(error: z.ZodError): Record<string, string> {
  const map: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] ? String(issue.path[0]) : 'form';
    if (!map[key]) {
      map[key] = issue.message;
    }
  }
  return map;
}
