import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PROJECTS } from '../../data/nuzulData';

export const HomeFeaturedCaseStudy: React.FC = () => {
  const { lang } = useApp();
  const ar = lang === 'ar';
  const ArrowIcon = ar ? ArrowLeft : ArrowRight;
  const featured = PROJECTS[0];

  const metrics = [
    {
      id: 'cameras',
      value: '180+',
      labelAr: 'كاميرا IP بدقة 4K',
      labelEn: '4K IP cameras deployed',
    },
    {
      id: 'retention',
      value: '90',
      labelAr: 'يوماً من الأرشفة المتواصلة',
      labelEn: 'Days continuous RAID-6 retention',
    },
    {
      id: 'mailboxes',
      value: '200+',
      labelAr: 'صندوق بريد مؤمَّن',
      labelEn: 'DMARC-secured mailboxes',
    },
  ];

  return (
    <section
      data-testid="home-featured-case-study"
      aria-labelledby="home-case-study-title"
      className="section-spacing-home bg-page border-b border-token"
    >
      <div className="container-nuzul">
        <div className="clean-card p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="eyebrow">
                {ar
                  ? 'دراسة حالة · مستشفى تخصصي خاص — القاهرة'
                  : 'Case Study · Private Specialist Hospital — Cairo'}
              </p>

              <h2 id="home-case-study-title" className="text-2xl sm:text-3xl font-bold text-main">
                {ar
                  ? 'إعادة بناء البنية التحتية لمستشفى تخصصي'
                  : 'Rebuilding IT infrastructure for a specialist hospital'}
              </h2>

              <p className="text-muted text-base leading-relaxed">
                {ar
                  ? 'فصل شبكة الأجهزة الطبية عن شبكات الإدارة والزوار، وتشغيل منظومة مراقبة وبريد مؤسسي مؤمَّن — دون إيقاف العيادات.'
                  : 'Isolated clinical devices from admin and guest traffic, and deployed redundant surveillance and authenticated corporate email — without halting clinics.'}
              </p>

              <dl
                data-testid="featured-case-scope-counters"
                className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-token"
              >
                {metrics.map((m) => (
                  <div key={m.id}>
                    <dd
                      data-testid={`case-counter-${m.id}`}
                      className="text-2xl sm:text-3xl font-bold text-main"
                    >
                      <bdi className="num">{m.value}</bdi>
                    </dd>
                    <dt className="mt-1 text-xs sm:text-sm text-muted leading-snug">
                      {ar ? m.labelAr : m.labelEn}
                    </dt>
                  </div>
                ))}
              </dl>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                {featured && (
                  <Link
                    to={`/case-studies/${featured.id}`}
                    data-testid="home-case-study-cta"
                    className="link-arrow text-sm"
                  >
                    <span>{ar ? 'اقرأ دراسة الحالة' : 'Read case study'}</span>
                    <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                )}
                <Link
                  to="/case-studies"
                  className="inline-flex items-center min-h-[44px] text-sm font-medium text-muted hover-text-main transition-colors"
                >
                  {ar ? 'جميع الأعمال' : 'All case studies'}
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-5 rounded-xl bg-muted-band border border-token p-6 sm:p-8 flex flex-col justify-between h-full">
              <blockquote className="text-base sm:text-lg text-main leading-relaxed">
                «
                {ar
                  ? 'أعادوا تقسيم شبكة المستشفى وعزلوا الأجهزة الطبية، ونفّذوا التركيب خارج ساعات العمل دون تعطيل العيادات.'
                  : 'They segmented our hospital network, isolated medical devices on dedicated VLANs, and completed the rollout off-hours without disrupting clinics.'}
                »
              </blockquote>

              <figcaption className="mt-6 pt-5 border-t border-token">
                <div className="text-sm font-bold text-main">
                  {ar ? 'المدير العام' : 'General Director'}
                </div>
                <div className="text-xs text-muted mt-0.5">
                  {ar ? 'مستشفى تخصصي خاص · القاهرة' : 'Private Specialist Hospital · Cairo'}
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
