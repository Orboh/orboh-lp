import { Link } from 'react-router-dom';
import { useLocale, useLocaleHref } from '@/contexts/LocaleContext';
import { translations } from '@/i18n/translations';
import { NEWS_ITEMS } from '@/content/news';
import { ArrowOut, ArrowRight, SectionHeading, sectionPad, sectionInner } from './ui';

/**
 * Company news as a plain dated list: date and tag on the left, the headline
 * and a line of context on the right, one hairline between rows.
 */
export function NewsSection({ compact = false }: { compact?: boolean }) {
  const { locale } = useLocale();
  const l = useLocaleHref();
  const t = translations[locale].news;

  // Home page: the items from the latest date, one line each with its date and tag.
  if (compact) {
    const latest = NEWS_ITEMS[0];
    if (!latest) return null;
    const items = NEWS_ITEMS.filter((item) => item.date === latest.date);
    return (
      <section className={`${sectionPad} bg-canvas border-y border-hairline`}>
        <div className={`${sectionInner} divide-y divide-hairline`}>
          {items.map((item) => {
            const row = (
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 py-5">
                <span className="type-label text-muted shrink-0">{t.eyebrow}</span>
                <span className="type-label text-muted shrink-0">{item.date}</span>
                <span className="type-label text-accent shrink-0">{item.tag[locale]}</span>
                <span className="text-[16px] text-ink group-hover:text-accent transition-colors min-w-0">
                  {item.title[locale]}
                </span>
                {(item.url || item.path) &&
                  (item.path ? <ArrowRight className="w-3.5 h-3.5 shrink-0 text-accent" /> : <ArrowOut />)}
              </div>
            );
            return item.path ? (
              <Link key={item.key} to={l(item.path)} className="group block">{row}</Link>
            ) : item.url ? (
              <a key={item.key} href={item.url} target="_blank" rel="noopener noreferrer" className="group block">{row}</a>
            ) : (
              <div key={item.key}>{row}</div>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className={`${sectionPad} py-20 md:py-24 bg-canvas`}>
      <div className={sectionInner}>
        <SectionHeading label={t.eyebrow} title={t.title} className="mb-12" />

        <ul className="border-t border-ink">
          {NEWS_ITEMS.map((item) => {
            const content = (
              <div className="grid gap-3 py-7 md:grid-cols-[200px_1fr] md:gap-10">
                <div className="flex flex-wrap items-center gap-3 type-label md:flex-col md:items-start md:gap-2">
                  <span className="text-muted">{item.date}</span>
                  <span className="text-accent">{item.tag[locale]}</span>
                </div>
                <div>
                  <h3 className="type-display text-[19px] sm:text-[21px] text-ink transition-colors group-hover:text-accent">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-3 text-[17px] leading-[1.85] text-muted max-w-3xl">
                    {item.body[locale]}
                  </p>
                  {item.image && (
                    <img
                      src={item.image.src}
                      alt={item.image.alt[locale]}
                      loading="lazy"
                      className="mt-5 block w-full max-w-3xl aspect-[4/3] object-cover"
                    />
                  )}
                  {(item.url || item.path) && (
                    <span className="mt-4 inline-flex items-center gap-2 text-accent text-sm font-medium">
                      {item.linkLabel?.[locale] ?? t.visit}
                      {item.path ? <ArrowRight className="w-3.5 h-3.5 shrink-0" /> : <ArrowOut />}
                    </span>
                  )}
                </div>
              </div>
            );

            return (
              <li key={item.key} className="border-b border-hairline">
                {item.path ? (
                  <Link to={l(item.path)} className="group block">
                    {content}
                  </Link>
                ) : item.url ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
