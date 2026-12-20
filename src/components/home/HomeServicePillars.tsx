import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Server, Mail, Network, ShieldCheck, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const HomeServicePillars: React.FC = () => {
  const { lang } = useApp();
  const ar = lang === 'ar';
  const ArrowIcon = ar ? ArrowLeft : ArrowRight;

  const pillars = [
    {
      id: 'cloud',
      icon: Server,
      titleAr: 'سيرفرات Cloud VPS والاستضافة',
      titleEn: 'Cloud VPS & Web Hosting',
      descAr: 'سيرفرات KVM معزولة على أقراص NVMe.',
      descEn: 'Isolated KVM virtual servers running on enterprise NVMe arrays.',
      itemsAr: [
        'صلاحيات Root كاملة',
        'نسخ يومية تلقائية وSnapshots',
        'مراكز بيانات Tier-3+ في القاهرة وفرانكفورت',
      ],
      itemsEn: [
        'Full root SSH access & dedicated resources',
        'Automated daily backups & instant snapshots',
        'Tier-3+ data centers in Cairo & Frankfurt',
      ],
      href: '/hosting',
    },
    {
      id: 'email',
      icon: Mail,
      titleAr: 'البريد المؤسسي المُدار',
      titleEn: 'Managed Business Email',
      descAr: 'بريد رسمي على نطاق شركتك بإعدادات توثيق كاملة.',
      descEn: 'Corporate email on your company domain with full authentication.',
      itemsAr: [
        'سجلات SPF وDKIM وDMARC مُفعّلة',
        'ترحيل الصناديق دون فقدان رسائل',
        'فلترة البريد المزعج والتصيد',
      ],
      itemsEn: [
        'Pre-configured SPF, DKIM & DMARC records',
        'Zero-loss migration from existing mail hosts',
        'Inbound spam, spoofing & malware filtering',
      ],
      href: '/services?cat=cloud',
    },
    {
      id: 'infrastructure',
      icon: Network,
      titleAr: 'الشبكات وغرف السيرفرات',
      titleEn: 'Networking & Server Rooms',
      descAr: 'تأسيس شبكات المقار والفروع وفق معايير موثّقة.',
      descEn: 'Structured office cabling, rack buildouts and branch connectivity.',
      itemsAr: [
        'كابلات Cat6A وألياف ضوئية',
        'جدران حماية Fortinet وتقسيم VLAN',
        'ربط الفروع عبر IPsec VPN',
      ],
      itemsEn: [
        'Cat6A copper & fiber-optic cabling',
        'Fortinet firewalls & 802.1Q VLAN isolation',
        'Encrypted site-to-site IPsec VPN links',
      ],
      href: '/services?cat=infrastructure',
    },
    {
      id: 'security',
      icon: ShieldCheck,
      titleAr: 'الأمن السيبراني والنسخ الاحتياطي',
      titleEn: 'Cybersecurity & 3-2-1 Backup',
      descAr: 'حماية البيانات من الاختراق وهجمات الفدية.',
      descEn: 'Resilient data protection against breaches and ransomware.',
      itemsAr: [
        'نسخ احتياطي 3-2-1 غير قابل للتعديل',
        'فحص الثغرات واختبار الاختراق',
        'مراقبة السجلات والتنبيه الفوري',
      ],
      itemsEn: [
        'Immutable off-site 3-2-1 backup architecture',
        'Vulnerability assessments & penetration tests',
        'Log monitoring & immediate incident alerts',
      ],
      href: '/services?cat=security',
    },
  ];

  return (
    <section
      data-testid="home-pillars-section"
      aria-labelledby="home-pillars-title"
      className="section-spacing-home bg-muted-band border-b border-token"
    >
      <div className="container-nuzul">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 id="home-pillars-title" className="section-title">
              {ar ? 'أربع خدمات، وفريق واحد مسؤول' : 'Four core services, one accountable team'}
            </h2>
            <p className="section-lead mt-2.5">
              {ar
                ? 'من السيرفر إلى صندوق البريد: نتولى التشغيل والمراقبة والحماية.'
                : 'From server hardware to corporate inboxes: we handle operations, monitoring and protection.'}
            </p>
          </div>

          <Link
            to="/services"
            data-testid="home-all-services-link"
            className="link-arrow text-sm shrink-0"
          >
            <span>{ar ? 'استعرض الخدمات المؤسسية' : 'All enterprise services'}</span>
            <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            const items = ar ? pillar.itemsAr : pillar.itemsEn;
            return (
              <Link
                key={pillar.id}
                to={pillar.href}
                data-testid={`pillar-card-link-${pillar.id}`}
                className="clean-card clean-card-hover p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg border border-token bg-muted-band flex items-center justify-center text-accent-brand mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-main group-hover:text-accent transition-colors">
                    {ar ? pillar.titleAr : pillar.titleEn}
                  </h3>

                  <p className="mt-1.5 text-sm text-muted leading-relaxed">
                    {ar ? pillar.descAr : pillar.descEn}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-token space-y-2.5">
                    {items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-main">
                        <Check className="w-4 h-4 text-accent-brand shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-token inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  <span>{ar ? 'التفاصيل' : 'Details'}</span>
                  <ArrowIcon
                    className="w-4 h-4 shrink-0 transition-transform rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
