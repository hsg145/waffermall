import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowUp,
  Clock,
  Facebook,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useMallStore } from '../../hooks/useMallStore';
import { BrandLogo } from '../brand/BrandLogo';

const NAV_LINKS = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/about', label: 'من نحن' },
  { to: '/categories', label: 'الأقسام' },
  { to: '/offers', label: 'العروض' },
  { to: '/gallery', label: 'معرض الصور' },
  { to: '/location', label: 'موقعنا' },
  { to: '/contact', label: 'تواصل معنا' },
];

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useMallStore();
  const { siteSettings, mallInfo, categories } = state;
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        setShowScrollTop(y > 420);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visibleCategories = useMemo(
    () =>
      categories
        .filter((c) => c.visible)
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .slice(0, 6),
    [categories]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F6] text-[#18251E] overflow-x-clip">
      {/* Scroll Reading Progress Bar */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-l from-[#0CB66A] via-[#D6A52B] to-[#087A49] origin-right z-50 pointer-events-none"
        />
      )}

      {/* A. Slim Dismissible Announcement Bar */}
      {siteSettings.announcementEnabled && !announcementDismissed && (
        <div className="bg-[#063B2C] text-white border-b border-[#D6A52B]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="w-6 shrink-0" aria-hidden="true" />
            <p className="font-medium text-center truncate text-[#F2D58A]">
              {siteSettings.announcementText}
            </p>
            <button
              type="button"
              onClick={() => setAnnouncementDismissed(true)}
              aria-label="إخفاء شريط الإعلان"
              className="p-1 text-white/70 hover:text-white transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* B. Sticky 3-Zone Header Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#063B2C]/10'
            : 'bg-white border-b border-[#063B2C]/8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Mark */}
          <Link to="/" aria-label="العودة إلى الرئيسية — وفّر معنا مول" className="shrink-0">
            <BrandLogo variant="horizontal" />
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-5 xl:gap-6">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#087A49] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#D6A52B] after:rounded-full'
                      : 'text-[#18251E]/80 hover:text-[#063B2C]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/offers"
              className="cta-shimmer hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#087A49] text-white text-sm font-bold hover:bg-[#063B2C] transition-colors shadow-xs whitespace-nowrap shrink-0"
            >
              اكتشف عروضنا
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="فتح القائمة الجانبية"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#063B2C]/15 text-[#063B2C] hover:bg-[#F7F9F6] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile RTL Slide-Over Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="قائمة الموقع">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#063B2C]/10">
                  <BrandLogo variant="horizontal" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="إغلاق القائمة"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-[#18251E]/70 hover:bg-[#F7F9F6]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="mt-5 flex flex-col gap-1">
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                          isActive
                            ? 'bg-[#063B2C] text-white'
                            : 'text-[#18251E] hover:bg-[#F7F9F6] hover:text-[#087A49]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </div>
              <div className="pt-5 border-t border-[#063B2C]/10">
                <Link
                  to="/offers"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#087A49] text-white text-sm font-bold hover:bg-[#063B2C] transition-colors"
                >
                  اكتشف عروضنا
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content with instant, snappy route transition */}
      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </main>

      {/* N. Footer */}
      <footer className="bg-[#063B2C] text-white border-t border-[#D6A52B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Col 1: Brand & Brief */}
            <div className="space-y-4">
              <BrandLogo variant="white" showEnglish />
              <p className="text-sm text-white/80 leading-relaxed">{siteSettings.footerBrief}</p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {mallInfo.messengerUrl && (
                  <a
                    href={mallInfo.messengerUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="قناة المجتمع على ماسنجر"
                    className="inline-flex items-center gap-1.5 px-3 h-10 rounded-xl bg-[#087A49] hover:bg-[#D6A52B] hover:text-[#063B2C] text-xs font-bold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>قناة المجتمع</span>
                  </a>
                )}
                <a
                  href={`tel:${mallInfo.phone.replace(/[^\d+]/g, '')}`}
                  aria-label="اتصال هاتفي بوفّر معنا مول"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#0CB66A] flex items-center justify-center transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
                {mallInfo.facebookUrl && (
                  <a
                    href={mallInfo.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="فيسبوك وفّر معنا مول"
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#D6A52B] hover:text-[#063B2C] flex items-center justify-center transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Col 2: Site Links */}
            <div>
              <h3 className="font-display font-bold text-base text-[#F2D58A] mb-4">روابط الموقع</h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="hover:text-[#F2D58A] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Category Links */}
            <div>
              <h3 className="font-display font-bold text-base text-[#F2D58A] mb-4">أقسام المول</h3>
              <ul className="space-y-2.5 text-sm text-white/80">
                {visibleCategories.map((cat) => (
                  <li key={cat.id}>
                    <Link to={`/categories/${cat.slug}`} className="hover:text-[#F2D58A] transition-colors">
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/categories" className="text-[#F2D58A] font-semibold hover:underline">
                    عرض جميع الأقسام
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Address & Hours */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-base text-[#F2D58A] mb-4">معلومات التواصل</h3>
              <div className="flex items-start gap-2.5 text-sm text-white/85">
                <MapPin className="w-4 h-4 text-[#D6A52B] shrink-0 mt-1" />
                <div>
                  <p>{mallInfo.address}</p>
                  <p className="text-white/65 text-xs mt-0.5">{mallInfo.landmark}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/85">
                <Phone className="w-4 h-4 text-[#D6A52B] shrink-0" />
                <a
                  href={`tel:${mallInfo.phone.replace(/[^\d+]/g, '')}`}
                  className="tabular-nums hover:text-[#F2D58A] transition-colors"
                >
                  {mallInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/85">
                <Clock className="w-4 h-4 text-[#D6A52B] shrink-0" />
                <span>{mallInfo.workingHours}</span>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
            <p>© {new Date().getFullYear()} {mallInfo.nameAr} — بروقين · جميع الحقوق محفوظة.</p>
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="hover:text-[#F2D58A] transition-colors">
                سياسة الخصوصية
              </Link>
              <Link to="/terms" className="hover:text-[#F2D58A] transition-colors">
                شروط الاستخدام
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}
            aria-label="العودة إلى الأعلى"
            className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-[#063B2C] text-[#F2D58A] border border-[#D6A52B]/40 shadow-lg hover:bg-[#087A49] transition-colors flex items-center justify-center"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
