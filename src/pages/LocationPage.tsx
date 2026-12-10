import React, { useState } from 'react';
import {
  Check,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
} from 'lucide-react';
import { useMallStore } from '../hooks/useMallStore';
import { buildGoogleMapsEmbedUrl, buildGoogleMapsLink } from '../lib/formatters';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { VisualMedia } from '../components/ui/VisualMedia';

export const LocationPage: React.FC = () => {
  const { state, showToast } = useMallStore();
  const { mallInfo } = state;
  const [copied, setCopied] = useState(false);

  const fullAddress = `${mallInfo.address} — ${mallInfo.landmark}`;
  const embedUrl = buildGoogleMapsEmbedUrl(mallInfo.mapsEmbedQuery, mallInfo.coordinates);
  const directUrl = buildGoogleMapsLink(
    mallInfo.mapsDirectUrl,
    mallInfo.mapsEmbedQuery,
    mallInfo.coordinates
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      showToast('تم نسخ العنوان بنجاح');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('تعذر النسخ التلقائي', 'info');
    }
  };

  return (
    <div>
      <section className="bg-[#063B2C] text-white py-14 border-b border-[#D6A52B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <Breadcrumbs items={[{ label: 'الرئيسية', to: '/' }, { label: 'موقعنا' }]} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            موقع {mallInfo.nameAr}
          </h1>
          <p className="text-base text-white/80 max-w-2xl">
            سهولة الوصول إلينا في قلب بروقين، مع خريطة تفاعلية بالإحداثيات الدقيقة وإرشادات واضحة لأقرب المعالم.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F7F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-6 space-y-5 shadow-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#087A49] shrink-0 mt-1" />
                <div>
                  <h2 className="font-display font-bold text-base text-[#063B2C]">العنوان التفصيلي</h2>
                  <p className="text-sm text-[#18251E]/85 mt-1">{mallInfo.address}</p>
                  {mallInfo.coordinates && (
                    <p className="text-xs font-mono text-[#087A49] mt-1 tabular-nums" dir="ltr">
                      {mallInfo.coordinates}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-[#D6A52B] shrink-0 mt-1" />
                <div>
                  <h2 className="font-display font-bold text-base text-[#063B2C]">أقرب علامة مميزة</h2>
                  <p className="text-sm text-[#18251E]/85 mt-1">{mallInfo.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#087A49] shrink-0 mt-1" />
                <div>
                  <h2 className="font-display font-bold text-base text-[#063B2C]">ساعات العمل</h2>
                  <p className="text-sm text-[#18251E]/85 mt-1">{mallInfo.workingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#087A49] shrink-0 mt-1" />
                <div>
                  <h2 className="font-display font-bold text-base text-[#063B2C]">الهاتف للتواصل والاستفسار</h2>
                  <a
                    href={`tel:${mallInfo.phone.replace(/[^\d+]/g, '')}`}
                    className="text-sm font-bold text-[#087A49] hover:underline mt-1 inline-block tabular-nums"
                  >
                    {mallInfo.phone}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href={directUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cta-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087A49] text-white text-sm font-bold hover:bg-[#063B2C] transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>فتح الاتجاهات</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#063B2C]/15 text-[#063B2C] text-sm font-bold hover:bg-[#F7F9F6]"
                >
                  {copied ? <Check className="w-4 h-4 text-[#087A49]" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'تم النسخ' : 'نسخ العنوان'}</span>
                </button>
                <a
                  href={`tel:${mallInfo.phone.replace(/[^\d+]/g, '')}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#087A49]/25 text-[#087A49] text-sm font-bold hover:bg-[#087A49]/5"
                >
                  <Phone className="w-4 h-4" />
                  <span>اتصل الآن</span>
                </a>
                {mallInfo.messengerUrl && (
                  <a
                    href={mallInfo.messengerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#063B2C] text-[#F2D58A] text-sm font-bold hover:bg-[#087A49] hover:text-white transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>قناة المجتمع</span>
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#063B2C]/10 aspect-16/9">
              <VisualMedia
                src={mallInfo.coverImage}
                alt="صورة واجهة وفّر معنا مول في بروقين"
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#063B2C]/12 min-h-[460px] bg-white">
            <iframe
              title="خريطة وفّر معنا مول في بروقين"
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[460px] border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
