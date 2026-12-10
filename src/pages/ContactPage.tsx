import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Facebook,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { useMallStore } from '../hooks/useMallStore';
import { contactFormSchema, extractZodErrors } from '../lib/validations';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export const ContactPage: React.FC = () => {
  const { state, dispatch, showToast } = useMallStore();
  const { mallInfo } = state;

  const [form, setForm] = useState({
    name: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactFormSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(extractZodErrors(parsed.error));
      showToast('يرجى التحقق من الحقول المطلوبة', 'error');
      return;
    }

    setErrors({});
    dispatch({
      type: 'SUBMIT_MESSAGE',
      payload: {
        id: `msg-${Date.now()}`,
        name: parsed.data.name,
        phone: parsed.data.phone,
        subject: parsed.data.subject,
        message: parsed.data.message,
        createdAt: new Date().toISOString(),
        status: 'new',
      },
    });
    setForm({ name: '', phone: '', subject: '', message: '' });
    setSubmitted(true);
    showToast('تم إرسال رسالتك بنجاح! سيتواصل معك فريق وفّر معنا مول قريباً.');
  };

  return (
    <div>
      <section className="bg-[#063B2C] text-white py-14 border-b border-[#D6A52B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <Breadcrumbs items={[{ label: 'الرئيسية', to: '/' }, { label: 'تواصل معنا' }]} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            تواصل مع {mallInfo.nameAr}
          </h1>
          <p className="text-base text-white/80 max-w-2xl">
            نسعد باستقبال استفساراتكم وملاحظاتكم واقتراحاتكم عبر النموذج أو عبر الاتصال الهاتفي وقناة المجتمع.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F7F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#063B2C]/10 p-6 sm:p-8 shadow-xs">
            <h2 className="font-display font-bold text-2xl text-[#063B2C] mb-6">أرسل لنا رسالة</h2>

            {submitted && (
              <div
                role="status"
                className="mb-6 rounded-xl bg-[#087A49]/10 border border-[#087A49]/25 p-4 flex items-start gap-3 text-sm text-[#063B2C]"
              >
                <CheckCircle2 className="w-5 h-5 text-[#087A49] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">تم استلام رسالتك بنجاح</p>
                  <p className="text-[#18251E]/75 mt-0.5">
                    شكراً لتواصلك مع وفّر معنا مول في بروقين. يسعدنا خدمتك ويمكنك الاتصال بنا مباشرة على {mallInfo.phone} لأي استفسار عاجل.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-bold text-[#063B2C] mb-1.5">
                    الاسم الكامل
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="مثال: أحمد محمد"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F7F9F6] focus:bg-white ${
                      errors.name ? 'border-red-500' : 'border-[#063B2C]/15'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-bold text-[#063B2C] mb-1.5">
                    رقم الهاتف
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="0597060560"
                    className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F7F9F6] focus:bg-white tabular-nums ${
                      errors.phone ? 'border-red-500' : 'border-[#063B2C]/15'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-bold text-[#063B2C] mb-1.5">
                  الموضوع
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="مثال: استفسار عن عرض أو منتج"
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F7F9F6] focus:bg-white ${
                    errors.subject ? 'border-red-500' : 'border-[#063B2C]/15'
                  }`}
                />
                {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-bold text-[#063B2C] mb-1.5">
                  الرسالة
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="اكتب رسالتك أو استفسارك هنا..."
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm bg-[#F7F9F6] focus:bg-white ${
                    errors.message ? 'border-red-500' : 'border-[#063B2C]/15'
                  }`}
                />
                {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="cta-shimmer inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#087A49] text-white font-bold text-sm hover:bg-[#063B2C] transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>إرسال الرسالة</span>
              </button>
            </form>
          </div>

          {/* Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-6 space-y-5 shadow-xs">
              <h2 className="font-display font-bold text-xl text-[#063B2C]">بيانات التواصل المباشر</h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#087A49] shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-bold text-[#063B2C]">العنوان</p>
                  <p className="text-sm text-[#18251E]/80 mt-0.5">{mallInfo.address}</p>
                  <p className="text-xs text-[#18251E]/60 mt-0.5">{mallInfo.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#087A49] shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-bold text-[#063B2C]">للتواصل والاستفسار</p>
                  <a
                    href={`tel:${mallInfo.phone.replace(/[^\d+]/g, '')}`}
                    className="text-sm font-bold text-[#087A49] hover:underline mt-0.5 inline-block tabular-nums"
                  >
                    {mallInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#087A49] shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-bold text-[#063B2C]">ساعات العمل</p>
                  <p className="text-sm text-[#18251E]/80 mt-0.5">{mallInfo.workingHours}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#063B2C]/10">
                <p className="text-sm font-bold text-[#063B2C] mb-3">القنوات والمجتمع الرسمي</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {mallInfo.messengerUrl && (
                    <a
                      href={mallInfo.messengerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#063B2C] text-[#F2D58A] text-sm font-bold hover:bg-[#087A49] hover:text-white transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>قناة المجتمع</span>
                    </a>
                  )}
                  <a
                    href={`tel:${mallInfo.phone.replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F7F9F6] border border-[#087A49]/25 text-sm font-bold text-[#087A49] hover:border-[#087A49]"
                  >
                    <Phone className="w-4 h-4" />
                    <span>اتصال مباشر</span>
                  </a>
                  {mallInfo.facebookUrl && (
                    <a
                      href={mallInfo.facebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F7F9F6] border border-[#063B2C]/10 text-sm font-bold text-[#063B2C] hover:border-[#087A49]"
                    >
                      <Facebook className="w-4 h-4 text-[#087A49]" />
                      <span>فيسبوك</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
