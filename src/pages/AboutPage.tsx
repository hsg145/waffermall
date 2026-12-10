import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, HeartHandshake, ShoppingBag } from 'lucide-react';
import { useMallStore } from '../hooks/useMallStore';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { RealBranchTourSection } from '../components/home/HomeSections';
import { VisualMedia } from '../components/ui/VisualMedia';
import { IMAGES } from '../data/mock-categories';

export const AboutPage: React.FC = () => {
  const { state } = useMallStore();
  const { homepage, mallInfo } = state;

  return (
    <div>
      {/* Editorial Header */}
      <section className="bg-[#063B2C] text-white py-14 border-b border-[#D6A52B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <Breadcrumbs items={[{ label: 'الرئيسية', to: '/' }, { label: 'من نحن' }]} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            قصة {mallInfo.nameAr}
          </h1>
          <p className="text-base text-white/80 max-w-2xl leading-relaxed">
            وجهتكم العائلية الشاملة في قلب بروقين لتوفير جميع الاحتياجات الغذائية والمنزلية بجودة موثوقة وأسعار تنافسية.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#063B2C]/10 min-h-[340px]">
            <VisualMedia
              src={homepage.aboutImage}
              alt="واجهة وفّر معنا مول"
              className="w-full h-full"
              imgClassName="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#063B2C]">
              {homepage.aboutTitle}
            </h2>
            <p className="text-base text-[#18251E]/85 leading-relaxed">
              {homepage.aboutDescription}
            </p>
            <ul className="space-y-3 text-sm text-[#18251E]/80">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#087A49] shrink-0" />
                <span>أقسام مرتبة بوضوح لسهولة التسوق وتوفير الوقت.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#087A49] shrink-0" />
                <span>عروض دورية مدروسة تلبي احتياجات الأسرة الأساسية.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#087A49] shrink-0" />
                <span>معايير عالية في النظافة وتخزين المواد الغذائية والمبردات.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-16 bg-[#F7F9F6] border-y border-[#063B2C]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-7">
            <div className="w-11 h-11 rounded-xl bg-[#063B2C] text-[#F2D58A] flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-[#063B2C] mb-2">رؤيتنا</h3>
            <p className="text-sm text-[#18251E]/80 leading-relaxed">{homepage.aboutVision}</p>
          </div>
          <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-7">
            <div className="w-11 h-11 rounded-xl bg-[#087A49] text-white flex items-center justify-center mb-4">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-[#063B2C] mb-2">رسالتنا</h3>
            <p className="text-sm text-[#18251E]/80 leading-relaxed">{homepage.aboutMission}</p>
          </div>
          <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-7">
            <div className="w-11 h-11 rounded-xl bg-[#D6A52B] text-[#063B2C] flex items-center justify-center mb-4">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-xl text-[#063B2C] mb-2">قيمنا</h3>
            <p className="text-sm text-[#18251E]/80 leading-relaxed">{homepage.aboutValues}</p>
          </div>
        </div>
      </section>

      {/* Brand Identity Showcase */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-bold text-[#087A49]">الهوية والوعد</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#063B2C]">
              التوفير له عنوان.. {mallInfo.nameAr}
            </h2>
            <p className="text-base text-[#18251E]/80 leading-relaxed">
              نحرص على أن تكون زيارتكم لوفّر معنا مول تجربة متكاملة من لحظة الوصول وحتى إتمام مشترياتكم، مع فريق متعاون وحرص دائم على توافر الأصناف الأساسية والبدائل المتنوعة.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/offers"
                className="px-6 py-3 rounded-xl bg-[#087A49] text-white font-bold text-sm hover:bg-[#063B2C] transition-colors"
              >
                اكتشف العروض
              </Link>
              <Link
                to="/categories"
                className="px-6 py-3 rounded-xl border border-[#063B2C]/20 text-[#063B2C] font-bold text-sm hover:bg-[#F7F9F6] transition-colors"
              >
                تصفح الأقسام
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#063B2C]/10 aspect-4/3">
            <VisualMedia src={IMAGES.HERO_MALL} alt="أرفف وفّر معنا مول" className="w-full h-full" />
          </div>
        </div>
      </section>

      <RealBranchTourSection />
    </div>
  );
};
