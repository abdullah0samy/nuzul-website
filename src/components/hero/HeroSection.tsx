import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { lang } = useApp();
  const ar = lang === 'ar';
  const ArrowIcon = ar ? ArrowLeft : ArrowRight;

  // Static, verifiable facts — no simulated live metrics
  const facts = [
    {
      id: 'regions',
      label: ar ? 'مراكز البيانات' : 'Data centers',
      value: ar ? 'القاهرة · فرانكفورت' : 'Cairo · Frankfurt',
      note: ar ? 'مستوى Tier-3+' : 'Tier-3+ facilities',
      ltr: false,
    },
    {
      id: 'sla',
      label: ar ? 'ضمان التشغيل' : 'Uptime SLA',
      value: '99.95%',
      note: ar ? 'بعقد مكتوب' : 'Written SLA',
      ltr: true,
    },
    {
      id: 'storage',
      label: ar ? 'التخزين' : 'Storage',
      value: 'NVMe RAID-10',
      note: ar ? 'نسخ احتياطي 3-2-1' : '3-2-1 backups',
      ltr: true,
    },
    {
      id: 'access',
      label: ar ? 'الوصول' : 'Access',
      value: 'Full Root · KVM',
      note: ar ? 'ملكية كاملة لبياناتك' : 'You own your data',
      ltr: true,
    },
  ];

  return (
    <section
      data-testid="home-hero-section"
      aria-labelledby="hero-title"
      className="bg-hero-band"
    >
      <div className="container-nuzul pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-mint mb-4">
            {ar
              ? 'استضافة وبنية تحتية للشركات — مصر والخليج'
              : 'Hosting & infrastructure for businesses — Egypt & the Gulf'}
          </p>

          <h1
            id="hero-title"
            className="text-[2rem] sm:text-5xl font-bold text-on-navy leading-[1.2]"
          >
            {ar
              ? 'بنية تحتية سحابية موثوقة لأعمالك، بعقد SLA واضح'
              : 'Reliable cloud infrastructure, backed by a clear SLA'}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-on-navy-muted leading-relaxed max-w-2xl">
            {ar
              ? 'سيرفرات Cloud VPS على أقراص NVMe، وبريد مؤسسي مُدار، ونسخ احتياطي معزول — بفواتير ضريبية محلية بالجنيه أو الدولار.'
              : 'NVMe Cloud VPS, managed business email and isolated backups — with local tax invoices in EGP or USD.'}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#plans"
              data-testid="hero-primary-cta"
              className="btn-on-dark h-12 px-6 text-[0.9375rem]"
            >
              <span>{ar ? 'استعرض خطط السيرفرات' : 'View server plans'}</span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              data-testid="hero-secondary-cta"
              className="btn-navy-secondary h-12 px-6 text-[0.9375rem]"
            >
              {ar ? 'تواصل مع مهندس' : 'Talk to an engineer'}
            </Link>
          </div>
        </div>

        <dl
          data-testid="hero-status-strip"
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 border border-navy rounded-xl overflow-hidden"
        >
          {facts.map((f, i) => (
            <div
              key={f.id}
              className={`p-5 sm:p-6 border-navy ${i % 2 === 1 ? 'border-s' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-s' : ''}`}
            >
              <dt className="flex items-center gap-2 text-xs font-medium text-on-navy-muted">
                {f.id === 'sla' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--mint)]" aria-hidden="true" />
                )}
                {f.label}
              </dt>
              <dd className="mt-2">
                <span className="block text-base sm:text-lg font-semibold text-on-navy">
                  {f.ltr ? <bdi className="num">{f.value}</bdi> : f.value}
                </span>
                <span className="block mt-1 text-xs text-on-navy-muted">{f.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
