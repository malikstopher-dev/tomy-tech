import { setRequestLocale } from 'next-intl/server';
import HeroSection from '@/components/HeroSection';
import ServiceCard from '@/components/ServiceCard';
import Slideshow from '@/components/Slideshow';

export default async function HomePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const slideshowImages = [
    { src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80', caption: 'Infrastructure réseau professionnelle' },
    { src: 'https://images.unsplash.com/photo-1557597774-9d2732df76f7?w=1200&q=80', caption: 'Sécurité et surveillance avancées' },
    { src: 'https://images.unsplash.com/photo-1534665482403-a909d0d97c67?w=1200&q=80', caption: 'Solutions IT sur mesure' },
    { src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80', caption: 'Technologie de pointe' },
    { src: 'https://images.unsplash.com/photo-1581092921461-39b21c1d1f5a?w=1200&q=80', caption: 'Dépannage express' },
  ];

  return (
    <>
      <HeroSection />
      <Slideshow images={slideshowImages} title={locale === 'fr' ? 'Nos Réalisations' : locale === 'pt' ? 'Nossos Projetos' : 'Our Work'} />
      <StatsSection locale={locale} />
      <AboutSection locale={locale} />
      <ServicesSection locale={locale} />
      <WhyChooseUsSection locale={locale} />
      <CtaSection locale={locale} />
    </>
  );
}

function StatsSection({ locale }) {
  const stats = [
    { number: '150+', label: { fr: 'Projets Réalisés', en: 'Completed Projects', pt: 'Projetos Realizados' } },
    { number: '98%', label: { fr: 'Clients Satisfaits', en: 'Satisfied Clients', pt: 'Clientes Satisfeitos' } },
    { number: '10+', label: { fr: "Années d'Expertise", en: 'Years of Expertise', pt: 'Anos de Experiência' } },
    { number: '24/7', label: { fr: 'Support Technique', en: 'Technical Support', pt: 'Suporte Técnico' } },
  ];

  return (
    <section className="py-12 md:py-16 bg-brand-navy">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-brand-gold mb-1">{stat.number}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label[locale]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

async function AboutSection({ locale }) {
  const { getTranslations } = await import('next-intl/server');
  const t = await getTranslations({ locale, namespace: 'about' });

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 bg-brand-gold/10 border border-brand-gold/20 rounded-full text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
              {locale === 'fr' ? 'À propos' : locale === 'pt' ? 'Sobre' : 'About'}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-6 leading-tight">{t('title')}</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{t('text')}</p>
            <div className="mt-8 flex gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="w-2 h-2 bg-brand-gold rounded-full" />
                {locale === 'fr' ? 'Certification ISO' : locale === 'pt' ? 'Certificação ISO' : 'ISO Certification'}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="w-2 h-2 bg-brand-gold rounded-full" />
                {locale === 'fr' ? 'Garantie Satisfaction' : locale === 'pt' ? 'Garantia de Satisfação' : 'Satisfaction Guarantee'}
              </div>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80)' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <div className="text-white text-sm font-medium">TOMY Tech — Excellence technologique</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

async function ServicesSection({ locale }) {
  const { getTranslations } = await import('next-intl/server');
  const t = await getTranslations({ locale, namespace: 'services' });

  const serviceKeys = ['network', 'security', 'it', 'express', 'quote'];

  return (
    <section className="py-16 md:py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-1.5 bg-brand-gold/10 border border-brand-gold/20 rounded-full text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
            {locale === 'fr' ? 'Expertises' : locale === 'pt' ? 'Expertises' : 'Expertise'}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">{t('title')}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t('description')}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {serviceKeys.map((key) => (
            <ServiceCard
              key={key}
              serviceKey={key}
              name={t(`${key}.name`)}
              description={t(`${key}.desc`)}
              ctaText={t('cta')}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

async function WhyChooseUsSection({ locale }) {
  const { getTranslations } = await import('next-intl/server');
  const t = await getTranslations({ locale, namespace: 'why' });
  const reasons = t.raw('reasons');

  const icons = ['🎯', '⚡', '🔧', '📋'];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-1.5 bg-brand-gold/10 border border-brand-gold/20 rounded-full text-brand-gold text-xs font-semibold uppercase tracking-widest mb-4">
            {locale === 'fr' ? 'Pourquoi nous' : locale === 'pt' ? 'Por que nós' : 'Why Us'}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-navy mb-4">{t('title')}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <div key={i} className="group p-8 rounded-2xl border border-gray-100 hover:border-brand-gold/30 hover:shadow-xl transition-all duration-300 bg-white hover:-translate-y-1">
              <div className="w-14 h-14 bg-brand-gold/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-brand-gold/20 transition-colors">
                <span className="text-2xl">{icons[i]}</span>
              </div>
              <h3 className="text-lg font-bold text-brand-navy mb-3">{reason.title}</h3>
              <p className="text-gray-600 leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

async function CtaSection({ locale }) {
  const { getTranslations } = await import('next-intl/server');
  const t = await getTranslations({ locale, namespace: 'contact' });

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-brand-navy">
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-10 right-10 w-96 h-96 border border-brand-gold/40 rounded-full" />
        <div className="absolute bottom-10 left-10 w-64 h-64 border border-brand-gold/30 rounded-full" />
      </div>
      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('title')}</h2>
        <p className="text-lg text-gray-400 mb-10">{t('subtitle')}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contact"
            className="px-10 py-4 bg-brand-gold text-brand-navy font-bold rounded-lg hover:bg-yellow-400 transition-all duration-300 text-lg shadow-lg shadow-brand-gold/20"
          >
            {locale === 'fr' ? 'Devis Gratuit' : locale === 'pt' ? 'Orçamento Grátis' : 'Free Quote'}
          </a>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white hover:text-brand-navy transition-all duration-300"
          >
            {locale === 'fr' ? 'WhatsApp' : locale === 'pt' ? 'WhatsApp' : 'WhatsApp'}
          </a>
        </div>
      </div>
    </section>
  );
}
