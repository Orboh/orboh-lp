import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Footer } from '@/components/Footer/Footer';
import { CTASection } from '@/components/CTA';
import {
  WAITLIST_URL,
  WASTE_COPY,
  WASTE_HERO_IMAGE,
  WasteLabSection,
  WasteWaitlistSection,
  WasteWhySection,
} from '@/components/IndustrialWaste';
import { useLocale, useLocaleHref } from '@/contexts/LocaleContext';
import { useSeo } from '@/seo/useSeo';
import { ArrowOut, ArrowRight, btnOutlineOnDark, btnSolidOnDark, sectionInner, sectionPad } from '@/components/ui';

/** The industrial waste sorting robot page. The sections live in components/IndustrialWaste. */

export function IndustrialWastePage() {
  const { locale } = useLocale();
  const l = useLocaleHref();
  const t = WASTE_COPY[locale];

  useSeo('industrial-waste', { scrollToTop: true });

  return (
    <Layout>
      {/* Hero */}
      <section className={`${sectionPad} pt-36 pb-20 md:pb-24 bg-carbon text-canvas`}>
        <div className={`${sectionInner} grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-center`}>
          <div>
            <div className="border-t border-carbon-hairline pt-3.5">
              <p className="type-label text-carbon-muted">{t.eyebrow}</p>
            </div>
            <h1 className="type-display-lg text-[2.1rem] sm:text-[2.9rem] lg:text-[3.3rem] mt-7 mb-8 whitespace-pre-line">
              {t.title}
            </h1>
            <p className="text-carbon-muted text-[19px] leading-[1.95] max-w-xl">{t.lead}</p>
            <a href={WAITLIST_URL} target="_blank" rel="noopener noreferrer" className={`${btnSolidOnDark} mt-10`}>
              {t.waitlistButton}
              <ArrowOut />
            </a>
          </div>
          <figure className="m-0">
            <div className="overflow-hidden bg-carbon" style={{ aspectRatio: '3 / 2' }}>
              <img src={WASTE_HERO_IMAGE} alt={t.heroImageAlt} className="w-full h-full object-cover" />
            </div>
            <figcaption className="type-label text-carbon-muted mt-3">{t.aiCaption}</figcaption>
          </figure>
        </div>
      </section>

      <WasteWhySection />

      <WasteLabSection />

      <WasteWaitlistSection />

      {/* Hiring */}
      <section className={`${sectionPad} py-20 md:py-24 bg-carbon text-canvas`}>
        <div className={sectionInner}>
          <h2 className="type-display text-[1.7rem] sm:text-[2.2rem] text-canvas max-w-3xl">{t.hiring.title}</h2>
          <p className="mt-6 text-[17px] leading-[1.9] text-carbon-muted max-w-2xl">{t.hiring.body}</p>
          <Link to={l('/hiring')} className={`${btnOutlineOnDark} mt-10`}>
            {t.hiring.button}
            <ArrowRight />
          </Link>
          <div className="mt-16">
            <Link
              to={l('/')}
              className="type-label inline-flex items-center gap-2 text-carbon-muted hover:text-canvas transition-colors duration-150"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              {t.backHome}
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </Layout>
  );
}
