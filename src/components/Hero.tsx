import { Link } from 'react-router-dom';
import { useLocale, useLocaleHref } from '@/contexts/LocaleContext';
import { translations } from '@/i18n/translations';
import { DEMO_VIDEO_SECTION_ID } from './DemoVideo';
import {
  ArrowOut,
  ArrowRight,
  btnSolidOnDark,
  btnOutlineOnDark,
  sectionPad,
  sectionInner,
} from './ui';

// Waitlist for the waste sorting robot (Tally), shared with /industrial-waste.
const WAITLIST_URL = 'https://tally.so/r/1WrJ1Q';

// AI-generated: waste sites have not cleared photography, so the hero says so.
const HERO_IMAGE = '/industrial-waste-grasp.webp';

export const HERO_SECTION_ID = 'hero-section';

export function HeroSection() {
  const { locale } = useLocale();
  const t = translations[locale].hero;
  const l = useLocaleHref();

  const scrollToNextSection = () => {
    const next = document.getElementById(DEMO_VIDEO_SECTION_ID);
    next?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id={HERO_SECTION_ID}
      className={`${sectionPad} min-h-[92vh] flex flex-col justify-end pt-32 pb-12 bg-carbon text-canvas relative overflow-hidden`}
    >
      {/* Full-bleed, uncropped, no frame — the photograph is the only rich
          object in the band. */}
      <img
        src={HERO_IMAGE}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Flat tint, not a gradient: both references build on hard colour
          blocks and treat gradients as a break in the language. */}
      <div className="absolute inset-0 bg-carbon/72" />

      <div className={`relative z-10 ${sectionInner}`}>
        <div className="max-w-5xl">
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

      <div className={`relative z-10 ${sectionInner} mt-16 flex items-end justify-between gap-6`}>
        <button
          type="button"
          onClick={scrollToNextSection}
          className="type-label text-carbon-muted hover:text-canvas transition-colors cursor-pointer"
          aria-label={t.scrollAria}
        >
          {t.scroll} ↓
        </button>
        <p className="type-label text-carbon-muted">{t.aiCaption}</p>
      </div>
    </section>
  );
}
