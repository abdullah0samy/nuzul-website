import React from 'react';
import { useApp } from '../../context/AppContext';

export const HomeHowWeWork: React.FC = () => {
  const { lang } = useApp();
  const ar = lang === 'ar';

  const steps = [
    {
      num: '01',
      titleAr: 'التقييم الفني',
      titleEn: 'Technical Audit',
      descAr:
        'نفحص البنية الحالية ونحدد الموارد المطلوبة فعلياً، ثم نسلّمك عرضاً فنياً مكتوباً.',
      descEn:
        'We inspect your existing setup, size actual resource needs, and deliver a written technical proposal.',
    },
    {
      num: '02',
      titleAr: 'الترحيل دون توقف',
      titleEn: 'Zero-Downtime Deployment',
      descAr:
        'ننفّذ النقل خارج ساعات العمل، مع خطة تراجع مُختبَرة.',
      descEn:
        'Migrations and network cutovers run outside business hours with a tested rollback plan.',
    },
    {
      num: '03',
      titleAr: 'التسليم وعقد SLA',
      titleEn: 'Full Handover & SLA',
      descAr:
        'تستلم جميع الصلاحيات والتوثيق باسم شركتك، مع دعم بمستويات استجابة محددة.',
      descEn:
        'You receive full root credentials and runbooks under your ownership, backed by clear SLA response tiers.',
    },
  ];

  return (
    <section
      data-testid="home-how-we-work"
      aria-labelledby="home-how-title"
      className="section-spacing-home bg-muted-band border-b border-token"
    >
      <div className="container-nuzul">
        <div className="max-w-2xl mb-10">
          <h2 id="home-how-title" className="section-title">
            {ar ? 'منهجية عمل واضحة من اليوم الأول' : 'A clear delivery process from day one'}
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <li key={step.num} className="clean-card p-6 sm:p-7">
              <span className="num text-xs font-bold text-accent block mb-3">
                {step.num}
              </span>
              <h3 className="text-lg font-bold text-main mb-2">
                {ar ? step.titleAr : step.titleEn}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {ar ? step.descAr : step.descEn}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
