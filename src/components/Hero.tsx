import { Link } from 'react-router-dom';
import { useLocale, useLocaleHref } from '@/contexts/LocaleContext';
import { translations } from '@/i18n/translations';
import { WAITLIST_URL, WASTE_WHY_SECTION_ID } from './IndustrialWaste';
import heroImageWebp from '@/assets/hero/hero-waste-sorting-ai.webp';
import {
  ArrowOut,
  ArrowRight,
  btnSolidOnDark,
  btnOutlineOnDark,
  sectionPad,
  sectionInner,
} from './ui';


export const HERO_SECTION_ID = 'hero-section';

export function HeroSection() {
  const { locale } = useLocale();
  const t = translations[locale].hero;
  const l = useLocaleHref();

  const scrollToNextSection = () => {
    const next = document.getElementById(WASTE_WHY_SECTION_ID);
    next?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id={HERO_SECTION_ID}
      className={`${sectionPad} min-h-[92vh] flex flex-col justify-end pt-32 pb-12 bg-carbon text-canvas relative overflow-hidden`}
    >
      {/* Full-bleed AI-generated illustration of a dual-arm robot sorting a
          waste pile; the caption says it is AI-generated. */}
      <img
        src={heroImageWebp}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover object-[70%_30%]"
      />
      {/* Flat tint, not a gradient: both references build on hard colour
          blocks and treat gradients as a break in the language. */}
      <div className="absolute inset-0 bg-carbon/72" />

      <div className={`relative z-10 ${sectionInner}`}>
        <div className="max-w-5xl lg:max-w-[58%]">
          <div className="border-t border-canvas/25 pt-3.5">
            <p className="type-label text-carbon-muted">{t.eyebrow}</p>
          </div>

          <h1 className="type-display-lg text-[2.4rem] sm:text-[3.4rem] lg:text-[4.2rem] mt-7 mb-7 whitespace-pre-line text-canvas">
            {t.title}
          </h1>

          <p className="text-[19px] leading-[1.95] text-carbon-muted max-w-xl mb-10 whitespace-pre-line">
            {t.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link to={l('/industrial-waste')} className={btnSolidOnDark}>
              {t.primaryCta}
              <ArrowRight />
            </Link>
            <a
              href={WAITLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={btnOutlineOnDark}
            >
              {t.waitlistCta}
              <ArrowOut />
            </a>
          </div>
        </div>
      </div>

      <div className={`relative z-10 ${sectionInner} mt-16 flex flex-wrap items-end gap-x-10 gap-y-3`}>
        <button
          type="button"
          onClick={scrollToNextSection}
          className="type-label text-carbon-muted hover:text-canvas transition-colors cursor-pointer"
          aria-label={t.scrollAria}
        >
          {t.scroll} ↓
        </button>
        <p className="type-label text-carbon-muted lg:max-w-[18rem]">{t.photoCaption}</p>
      </div>
    </section>
  );
}
