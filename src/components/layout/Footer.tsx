import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { NuzulLogo } from '../common/NuzulLogo';
import { NUZUL_CONTACT } from '../../data/nuzulData';

const PAYMENT_METHODS = [
  { id: 'instapay', ar: 'InstaPay', en: 'InstaPay' },
  { id: 'vodafone', ar: 'Vodafone Cash', en: 'Vodafone Cash' },
  { id: 'fawry', ar: 'Fawry', en: 'Fawry' },
  { id: 'cards', ar: 'Visa / Mastercard', en: 'Visa / Mastercard' },
  { id: 'bank', ar: 'تحويل بنكي', en: 'Bank transfer' },
];

export const Footer: React.FC = () => {
  const { lang } = useApp();
  const ar = lang === 'ar';

  const links = [
    { to: '/hosting', ar: 'الاستضافة والسيرفرات', en: 'Hosting & Servers' },
    { to: '/services', ar: 'الخدمات المؤسسية', en: 'Enterprise Services' },
    { to: '/pricing', ar: 'الأسعار', en: 'Pricing' },
    { to: '/case-studies', ar: 'أعمالنا', en: 'Case Studies' },
    { to: '/blog', ar: 'المدونة', en: 'Blog' },
    { to: '/about', ar: 'عن الشركة', en: 'About' },
    { to: '/contact', ar: 'تواصل معنا', en: 'Contact' },
  ];

  return (
    <footer className="bg-muted-band border-t border-token" data-testid="site-footer">
      <div className="container-nuzul py-12">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-token">
          <div className="max-w-sm space-y-3">
            <Link
              to="/"
              data-testid="footer-logo-link"
              className="inline-flex rounded-lg"
              aria-label={ar ? 'نُزُل تِك — الرئيسية' : 'Nuzul Tech — Home'}
            >
              <NuzulLogo size={26} variant="light" />
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              {ar
                ? 'استضافة سحابية وبنية تحتية للشركات في مصر والخليج.'
                : 'Cloud hosting and IT infrastructure for businesses in Egypt and the Gulf.'}
            </p>
          </div>

          <nav aria-label={ar ? 'روابط' : 'Footer links'}>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex items-center min-h-[44px] text-muted hover-text-main transition-colors">
                    {ar ? l.ar : l.en}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          data-testid="footer-payment-badges"
          className="py-6 border-b border-token flex flex-col md:flex-row md:items-center gap-3"
        >
          <span className="text-xs font-semibold text-muted shrink-0">
            {ar ? 'طرق الدفع' : 'Payment methods'}
          </span>
          <ul className="flex flex-wrap gap-2" aria-label={ar ? 'طرق الدفع' : 'Payment methods'}>
            {PAYMENT_METHODS.map((m) => (
              <li
                key={m.id}
                className="px-2.5 py-1 rounded-md border border-token bg-surface text-xs font-medium text-main"
              >
                {ar ? m.ar : m.en}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted">
          <p>
            © <span className="num">{new Date().getFullYear()}</span>{' '}
            {ar ? 'نُزُل تِك. جميع الحقوق محفوظة.' : 'Nuzul Tech. All rights reserved.'}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={`mailto:${NUZUL_CONTACT.email}`} className="num hover-text-main transition-colors">
              {NUZUL_CONTACT.email}
            </a>
            <a href={`tel:${NUZUL_CONTACT.rawPhone1}`} className="num hover-text-main transition-colors">
              {NUZUL_CONTACT.phone1}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
