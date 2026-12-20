import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Mail, Loader2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NUZUL_CONTACT } from '../../data/nuzulData';

export const HomeFinalCTA: React.FC = () => {
  const { lang } = useApp();
  const ar = lang === 'ar';

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [need, setNeed] = useState('cloud');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (name.trim().length < 2) {
      setError(ar ? 'أدخل الاسم الكامل.' : 'Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(ar ? 'أدخل بريداً إلكترونياً صحيحاً.' : 'Please enter a valid work email.');
      return;
    }

    if (phone.trim().length < 7) {
      setError(ar ? 'أدخل رقم هاتف صحيحاً.' : 'Please enter a valid phone number.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim() || (ar ? 'عميل مباشر' : 'Direct business inquiry'),
          phone: phone.trim(),
          email: email.trim(),
          serviceType: need || 'cloud',
          details: `Homepage quote request — service: ${need || 'cloud'}`,
          website_url: websiteUrl,
          turnstileVerified: true,
          lang,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.ok) {
        const firstFieldError =
          data?.fieldErrors && typeof data.fieldErrors === 'object'
            ? Object.values(data.fieldErrors)[0]
            : null;
        setError(
          (typeof firstFieldError === 'string' && firstFieldError) ||
            data?.message ||
            (ar ? 'تعذّر الإرسال. حاول مجدداً.' : 'Unable to send request. Please try again.')
        );
      } else {
        setReferenceId(data.referenceId);
      }
    } catch {
      setError(
        ar
          ? 'تعذّر الاتصال. راسلنا عبر واتساب.'
          : 'Connection error. Please reach us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      data-testid="home-final-cta"
      aria-labelledby="home-contact-title"
      className="section-spacing-home bg-page"
    >
      <div className="container-nuzul">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 id="home-contact-title" className="section-title">
              {ar
                ? 'تحدّث مباشرة مع مهندس بنية تحتية'
                : 'Speak directly with an infrastructure engineer'}
            </h2>
            <p className="text-muted text-base leading-relaxed">
              {ar
                ? 'أرسل احتياجك، ونرد خلال يوم عمل واحد بعرض فني وسعر واضح.'
                : 'Share your requirements and receive a clear technical scope and quote within one business day.'}
            </p>

            <div className="pt-4 mt-2 border-t border-token space-y-2">
              <div>
                <a
                  href={NUZUL_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="home-contact-whatsapp"
                  className="inline-flex items-center gap-2.5 min-h-[44px] text-sm font-semibold text-accent hover:underline"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{ar ? 'واتساب:' : 'WhatsApp:'}</span>
                  <bdi className="num">{NUZUL_CONTACT.phone1}</bdi>
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${NUZUL_CONTACT.email}`}
                  data-testid="home-contact-email"
                  className="inline-flex items-center gap-2.5 min-h-[44px] text-sm font-medium text-muted hover-text-main transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-accent-brand" aria-hidden="true" />
                  <bdi className="num">{NUZUL_CONTACT.email}</bdi>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="clean-card p-6 sm:p-8">
              {referenceId ? (
                <div
                  data-testid="home-contact-success"
                  className="p-6 rounded-lg bg-success-soft border border-success text-center space-y-3"
                >
                  <CheckCircle2 className="w-9 h-9 text-success mx-auto" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-main">
                    {ar ? 'تم استلام طلبك' : 'Request received'}
                  </h3>
                  <p className="text-xs font-semibold text-main">
                    {ar ? 'المرجع:' : 'Reference:'}{' '}
                    <bdi className="num text-accent">{referenceId}</bdi>
                  </p>
                  <p className="text-sm text-muted">
                    {ar
                      ? 'يتواصل معك مهندسنا خلال يوم عمل.'
                      : 'An engineer will follow up within one business day.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReferenceId(null);
                      setName('');
                      setCompany('');
                      setEmail('');
                      setPhone('');
                      setNeed('cloud');
                      setWebsiteUrl('');
                    }}
                    className="text-xs font-semibold text-accent underline pt-2 min-h-[44px]"
                  >
                    {ar ? 'إرسال طلب آخر' : 'Submit another request'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Honeypot field — hidden from human visitors */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="cta-website-url">Website</label>
                    <input
                      id="cta-website-url"
                      name="website_url"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cta-name" className="block text-xs font-semibold text-main mb-1.5">
                        {ar ? 'الاسم *' : 'Name *'}
                      </label>
                      <input
                        id="cta-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={ar ? 'الاسم' : 'Full name'}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm input-token"
                      />
                    </div>
                    <div>
                      <label htmlFor="cta-company" className="block text-xs font-semibold text-main mb-1.5">
                        {ar ? 'الشركة' : 'Company'}
                      </label>
                      <input
                        id="cta-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={ar ? 'اختياري' : 'Optional'}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm input-token"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cta-email" className="block text-xs font-semibold text-main mb-1.5">
                        {ar ? 'البريد الإلكتروني *' : 'Work Email *'}
                      </label>
                      <input
                        id="cta-email"
                        name="email"
                        type="email"
                        dir="ltr"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm input-token num"
                      />
                    </div>
                    <div>
                      <label htmlFor="cta-phone" className="block text-xs font-semibold text-main mb-1.5">
                        {ar ? 'الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                      </label>
                      <input
                        id="cta-phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+20 11..."
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm input-token num"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cta-need" className="block text-xs font-semibold text-main mb-1.5">
                      {ar ? 'الخدمة المطلوبة' : 'Service Needed'}
                    </label>
                    <select
                      id="cta-need"
                      name="serviceType"
                      value={need}
                      onChange={(e) => setNeed(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm input-token"
                    >
                      <option value="cloud">
                        {ar ? 'سيرفرات Cloud VPS والاستضافة' : 'Cloud VPS & Web Hosting'}
                      </option>
                      <option value="email">
                        {ar ? 'البريد المؤسسي المُدار' : 'Managed Business Email'}
                      </option>
                      <option value="infrastructure">
                        {ar ? 'الشبكات وغرف السيرفرات' : 'Networking & Server Rooms'}
                      </option>
                      <option value="security">
                        {ar ? 'الأمن السيبراني والنسخ الاحتياطي' : 'Cybersecurity & 3-2-1 Backup'}
                      </option>
                    </select>
                  </div>

                  {error && (
                    <p data-testid="home-contact-error" className="text-xs font-medium text-danger" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    data-testid="home-contact-submit"
                    className="btn-primary w-full py-3 text-sm"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                        <span>{ar ? 'جارٍ الإرسال...' : 'Sending...'}</span>
                      </>
                    ) : (
                      <span>{ar ? 'أرسل الطلب' : 'Send request'}</span>
                    )}
                  </button>

                  <p className="text-xs text-subtle text-center">
                    {ar
                      ? 'نستخدم بياناتك للرد على طلبك فقط.'
                      : 'We use your details solely to respond to your inquiry.'}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
