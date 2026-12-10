import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { useMallStore } from '../hooks/useMallStore';

export const PrivacyPage: React.FC = () => {
  const { state } = useMallStore();
  return (
    <div className="bg-[#F7F9F6] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <Breadcrumbs items={[{ label: 'الرئيسية', to: '/' }, { label: 'سياسة الخصوصية' }]} />
        <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-7 sm:p-10 space-y-6">
          <h1 className="font-display font-extrabold text-3xl text-[#063B2C]">سياسة الخصوصية</h1>
          <p className="text-sm text-[#18251E]/80 leading-relaxed">
            يحترم {state.mallInfo.nameAr} خصوصية زوار موقعه الإلكتروني ويلتزم بحماية أي بيانات يتم إرسالها عبر نماذج التواصل أو الاستفسار.
          </p>
          <div className="space-y-4 text-sm text-[#18251E]/80 leading-relaxed">
            <section>
              <h2 className="font-display font-bold text-lg text-[#063B2C] mb-1.5">1. البيانات التي نجمعها</h2>
              <p>
                عند تعبئة نموذج «تواصل معنا»، نطلب الاسم ورقم الهاتف وموضوع الرسالة وتفاصيل الاستفسار بغرض الرد عليكم وتحسين خدمات المول فقط.
              </p>
            </section>
            <section>
              <h2 className="font-display font-bold text-lg text-[#063B2C] mb-1.5">2. استخدام المعلومات</h2>
              <p>
                لا يتم بيع أو مشاركة معلومات الزوار مع أي جهات خارجية، وتُستخدم البيانات حصراً للرد على الاستفسارات أو تطوير تجربة المتسوقين داخل المول.
              </p>
            </section>
            <section>
              <h2 className="font-display font-bold text-lg text-[#063B2C] mb-1.5">3. حماية بيانات المتسوقين</h2>
              <p>
                نلتزم في {state.mallInfo.nameAr} بحفظ سرية بيانات التواصل وعدم استخدامها في أي أغراض إعلانية غير مرغوب فيها، ويمكنكم التواصل معنا عبر الهاتف {state.mallInfo.phone} لأي استفسار يتعلق بالخصوصية.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  const { state } = useMallStore();
  return (
    <div className="bg-[#F7F9F6] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <Breadcrumbs items={[{ label: 'الرئيسية', to: '/' }, { label: 'شروط الاستخدام' }]} />
        <div className="rounded-2xl bg-white border border-[#063B2C]/10 p-7 sm:p-10 space-y-6">
          <h1 className="font-display font-extrabold text-3xl text-[#063B2C]">شروط الاستخدام</h1>
          <p className="text-sm text-[#18251E]/80 leading-relaxed">
            باستخدامك لموقع {state.mallInfo.nameAr}، فإنك توافق على الضوابط التنظيمية التالية الخاصة بعرض المنتجات والعروض:
          </p>
          <div className="space-y-4 text-sm text-[#18251E]/80 leading-relaxed">
            <section>
              <h2 className="font-display font-bold text-lg text-[#063B2C] mb-1.5">1. صلاحية العروض والأسعار</h2>
              <p>
                جميع العروض المنشورة على الموقع تخضع للمدة الزمنية المحددة في صفحة العرض أو حتى نفاذ الكمية المتوفرة داخل فرع {state.mallInfo.address}.
              </p>
            </section>
            <section>
              <h2 className="font-display font-bold text-lg text-[#063B2C] mb-1.5">2. دقة البيانات</h2>
              <p>
                تعمل إدارة المول على تحديث الأسعار والصور والأوزان باستمرار، وفي حال وجود أي اختلاف طفيف يكون السعر المعتمد على الرف وصندوق المحاسبة هو الأساس.
              </p>
            </section>
            <section>
              <h2 className="font-display font-bold text-lg text-[#063B2C] mb-1.5">3. حقوق الملكية الفكرية</h2>
              <p>
                الشعار والتصاميم والهوية البصرية الخاصة بـ {state.mallInfo.nameAr} محفوظة ولا يجوز إعادة استخدامها تجارياً دون إذن خطي من الإدارة.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
