import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  HOSTING_PLANS,
  WEB_HOSTING_PLANS,
  type NormalizedHostingPlan,
} from '../../data/nuzulData';

const PLAN_SUMMARIES: Record<string, { ar: string; en: string }> = {
  'vps-10': {
    ar: 'المواقع وبيئات الاختبار',
    en: 'Websites & staging environments',
  },
  'vps-20': {
    ar: 'المتاجر وقواعد البيانات وأنظمة ERP',
    en: 'Stores, databases & ERP workloads',
  },
  'vps-30': {
    ar: 'تطبيقات SaaS والأحمال العالية',
    en: 'SaaS apps & high-traffic workloads',
  },
};

export const HomePlans: React.FC = () => {
  const { lang, currency, setCurrency, openServerConfigurator } = useApp();
  const ar = lang === 'ar';
  const ArrowIcon = ar ? ArrowLeft : ArrowRight;

  const displayCurrency = currency === 'USD' ? 'USD' : 'EGP';
  const plans = HOSTING_PLANS.slice(0, 3);
  const webStarter = WEB_HOSTING_PLANS[0];

  const formatPrimaryPrice = (egp: number, usd: number) => {
    if (displayCurrency === 'USD') {
      return `$${usd.toFixed(2)}`;
    }
    return ar ? `${egp.toLocaleString('en-US')} ج.م` : `${egp.toLocaleString('en-US')} EGP`;
  };

  const formatSecondaryPrice = (egp: number, usd: number) => {
    if (displayCurrency === 'USD') {
      return ar ? `${egp.toLocaleString('en-US')} ج.م` : `${egp.toLocaleString('en-US')} EGP`;
    }
    return `$${usd.toFixed(2)}`;
  };

  const handleOrder = (plan: NormalizedHostingPlan) => {
    openServerConfigurator(plan, 'cai', 'monthly');
  };

  return (
    <section
      id="plans"
      data-testid="home-plans-section"
      aria-labelledby="home-plans-title"
      className="section-spacing-home bg-page border-b border-token scroll-mt-16"
    >
      <div className="container-nuzul">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 id="home-plans-title" className="section-title">
              {ar ? 'خطط Cloud VPS بأسعار واضحة' : 'Cloud VPS plans with transparent pricing'}
            </h2>
            <p className="section-lead mt-2.5">
              {ar
                ? 'موارد KVM مخصصة وبدون رسوم تأسيس. الدفع شهرياً بالجنيه أو الدولار.'
                : 'Dedicated KVM resources with zero setup fees. Pay monthly in EGP or USD.'}
            </p>
          </div>

          <div
            className="segmented self-start md:self-auto shrink-0"
            role="group"
            aria-label={ar ? 'عملة العرض' : 'Display currency'}
          >
            <button
              type="button"
              data-testid="home-currency-egp"
              aria-pressed={displayCurrency === 'EGP'}
              onClick={() => setCurrency('EGP')}
            >
              {ar ? 'ج.م EGP' : 'EGP'}
            </button>
            <button
              type="button"
              data-testid="home-currency-usd"
              aria-pressed={displayCurrency === 'USD'}
              onClick={() => setCurrency('USD')}
              className="num"
            >
              USD ($)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const summary = PLAN_SUMMARIES[plan.id];
            const isFeatured = Boolean(plan.popular);
            const vcpuValue = plan.cpu.replace(/\s*Cores$/i, '');
            const ramValue = plan.ram.replace(/\s*DDR4\s*/i, ' ');
            const trafficValue = plan.bandwidth.split(' ').slice(0, 2).join(' ');

            const specRows = [
              { label: 'vCPU', value: vcpuValue },
              { label: 'RAM', value: ramValue },
              { label: 'NVMe', value: plan.storage.replace(/\s*NVMe$/i, ' GB').replace(' GB GB', ' GB') },
              { label: 'Traffic', value: trafficValue },
            ];

            return (
              <article
                key={plan.id}
                data-testid={`home-plan-card-${plan.id}`}
                className={`rounded-xl bg-surface p-6 sm:p-7 flex flex-col justify-between transition-shadow ${
                  isFeatured
                    ? 'border-2 border-[var(--accent-brand)] shadow-[var(--shadow-elevated)]'
                    : 'border border-token hover:border-[var(--border-strong)] shadow-[var(--shadow-card)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[24px]">
                    <h3 className="text-lg font-bold text-main">
                      <bdi className="num">{plan.name}</bdi>
                    </h3>
                    {isFeatured && (
                      <span className="px-2.5 py-0.5 rounded-md bg-accent-soft text-accent text-xs font-semibold">
                        {ar ? 'الأكثر طلباً' : 'Most popular'}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-sm text-muted">
                    {summary ? (ar ? summary.ar : summary.en) : ar ? plan.targetAudience : plan.targetAudienceEn}
                  </p>

                  <div className="mt-5 pb-5 border-b border-token">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-[2rem] font-bold text-main tracking-tight">
                        <bdi className="num">{formatPrimaryPrice(plan.basePriceEGP, plan.basePriceUSD)}</bdi>
                      </span>
                      <span className="text-sm text-muted">
                        / {ar ? 'شهر' : 'month'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-subtle">
                      <bdi className="num">{formatSecondaryPrice(plan.basePriceEGP, plan.basePriceUSD)}</bdi>
                      {' · '}
                      <span>{ar ? 'بدون رسوم تأسيس' : '$0 setup'}</span>
                    </p>
                  </div>

                  <dl className="mt-4 divide-y divide-[var(--border)] text-sm">
                    {specRows.map((row) => (
                      <div key={row.label} className="py-2.5 flex items-center justify-between gap-3">
                        <dt className="text-muted font-medium">
                          <bdi className="num">{row.label}</bdi>
                        </dt>
                        <dd className="font-semibold text-main">
                          <bdi className="num">{row.value}</bdi>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleOrder(plan)}
                    data-testid={`home-plan-cta-${plan.id}`}
                    className={`w-full text-sm ${isFeatured ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {ar ? 'اطلب السيرفر' : 'Deploy server'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-token flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
            <Check className="w-4 h-4 text-accent-brand shrink-0" aria-hidden="true" />
            <span>
              {ar
                ? 'جميع الخطط تشمل: حماية DDoS · عنوان IPv4 مخصص · Snapshots'
                : 'All plans include: DDoS protection · Dedicated IPv4 · Snapshots'}
            </span>
          </div>

          {webStarter && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-muted">
                {ar ? 'استضافة المواقع تبدأ من' : 'Managed web hosting from'}{' '}
                <strong className="font-semibold text-main">
                  <bdi className="num">
                    {formatPrimaryPrice(webStarter.basePriceEGP, webStarter.basePriceUSD)}
                  </bdi>
                </strong>{' '}
                {ar ? 'شهرياً —' : '/mo —'}
              </span>
              <Link to="/pricing" data-testid="home-compare-plans-link" className="link-arrow text-sm">
                <span>{ar ? 'قارن الخطط' : 'Compare all plans'}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
