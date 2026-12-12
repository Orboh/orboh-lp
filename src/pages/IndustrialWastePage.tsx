import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Footer } from '@/components/Footer/Footer';
import { CTASection } from '@/components/CTA';
import { useLocale, useLocaleHref } from '@/contexts/LocaleContext';
import { translations, type Locale } from '@/i18n/translations';
import { useSeo } from '@/seo/useSeo';
import {
  ArrowOut,
  ArrowRight,
  SectionHeading,
  btnOutlineOnDark,
  btnSolid,
  btnSolidOnDark,
  sectionInner,
  sectionPad,
} from '@/components/ui';

/**
 * The industrial waste sorting robot, in more depth than the home page's
 * WasteFocusSection.
 *
 * Public-copy rules (company-vault 06Marketing/orboh-lp-revamp-log.md and
 * product-marketing-context.md §11): no customer or facility names, no prices,
 * no autonomous success counts. Waste sites have not cleared photography, so
 * the hero is an AI-generated illustration, captioned as such; the only real
 * footage is from our own lab.
 */

const HERO_IMAGE = '/industrial-waste-grasp.webp';

// OpenArm tidying mock construction waste on a desk, autonomously, in our lab (October 2026, portrait).
const LAB_CLIP_SRC = '/openarm-desk-waste-2026-10.mp4';
const LAB_CLIP_POSTER = '/openarm-desk-waste-poster.jpg';

// Waitlist for the waste sorting robot (Tally).
const WAITLIST_URL = 'https://tally.so/r/1WrJ1Q';

type Copy = {
  eyebrow: string;
  title: string;
  lead: string;
  aiCaption: string;
  waitlistButton: string;
  problem: { label: string; title: string; lead: string; reasons: { title: string; body: string }[] };
  lab: { label: string; title: string; lead: string; caption: string; safety: string };
  waitlist: { label: string; title: string; body: string; button: string };
  hiring: { title: string; body: string; button: string };
  backHome: string;
};

const COPY: Record<Locale, Copy> = {
  ja: {
    eyebrow: 'DEVELOPMENT — INDUSTRIAL WASTE SORTING',
    title: '産業廃棄物を\n選別するロボット。',
    lead:
      '産業廃棄物の中間処理施設では、床に広げた廃棄物から、人が手で1つずつ取り出して仕分けています。コンベアを前提にした選別ロボットは、この作業には入れません。Orbohは、扱う物や足場が毎日変わる現場で、人の手に残ってきたこの作業をロボットに置き換えるために開発を進めています。',
    aiCaption: 'イメージ（AI生成）',
    waitlistButton: 'ウェイトリストに登録する',
    problem: {
      label: 'WHY IT IS STILL MANUAL',
      title: 'なぜ、今も人の手で\n選別しているのか。',
      lead: '既存の自動化は、決まった物が決まった流れで来ることを前提にしています。廃棄物の選別の現場は、その前提が成り立ちません。',
      reasons: [
        { title: '物が毎日変わる', body: '木くず、プラスチック、金属、長尺物。形も重さも材質も、持ち込まれるたびに違います。' },
        { title: 'ラインと大きな設備投資が前提', body: '選別ロボットの多くはコンベア上のピッキングで、入れるには施設の作り直しが必要です。' },
        { title: '量が一定でない', body: '持ち込みの量は日によって変わり、専用の設備では稼働率が上がりません。' },
        { title: '足場が悪い', body: '段差や敷鉄板、散らばった廃材の上では、車輪で動く機械は走れません。' },
        { title: '現場を止められない', body: '処理は毎日続きます。設置のために長く止めることはできません。' },
        { title: '粉塵と暑さ', body: '夏の選別作業は特に負担が大きく、人が集まりにくい仕事です。' },
      ],
    },
    lab: {
      label: 'IN OUR LAB',
      title: '見て、掴んで、仕分ける。',
      lead: '両腕ロボットが、机の上に広げた廃材を1つずつ見分けて掴み、置き場に移します。人は操作していません。',
      caption: '社内ラボでの自律動作（実写）',
      safety: '非常停止はソフトを介さず、ハードウェアで止めます。',
    },
    waitlist: {
      label: 'WAITLIST',
      title: '導入を検討している方は、\nウェイトリストへ。',
      body: '産業廃棄物の選別ロボットの実証や導入の準備が整い次第、ご連絡します。',
      button: 'ウェイトリストに登録する',
    },
    hiring: {
      title: 'このロボットを一緒に作るエンジニアを募集しています',
      body: '産業廃棄物の現場で動くロボットの、制御・学習・機構の開発に関わる仲間を探しています。',
      button: '採用情報を見る',
    },
    backHome: 'トップへ戻る',
  },
  en: {
    eyebrow: 'DEVELOPMENT — INDUSTRIAL WASTE SORTING',
    title: 'Robots that sort\nindustrial waste.',
    lead:
      'At industrial waste processing facilities, waste is spread out on the floor and people pick through it by hand, one item at a time. Sorting robots built around conveyors cannot do this job. Orboh is developing robots to take over this work, on sites where the items and the footing change every day.',
    aiCaption: 'Illustration (AI-generated)',
    waitlistButton: 'Join the waitlist',
    problem: {
      label: 'WHY IT IS STILL MANUAL',
      title: 'Why waste is still\nsorted by hand.',
      lead: 'Existing automation assumes known items arriving along a fixed line. On a waste sorting floor, that assumption does not hold.',
      reasons: [
        { title: 'The items change every day', body: 'Scrap wood, plastics, metal, long pieces. Shape, weight and material differ with every load.' },
        { title: 'Lines and heavy capital spending', body: 'Most sorting robots pick from a conveyor, and installing one means rebuilding the facility.' },
        { title: 'Volume is not steady', body: 'How much comes in changes day to day, so dedicated equipment sits idle.' },
        { title: 'Poor footing', body: 'Steps, steel plates and scattered debris stop wheeled machines.' },
        { title: 'The site cannot stop', body: 'Processing runs every day. There is no long shutdown for an installation.' },
        { title: 'Dust and heat', body: 'Sorting in summer is especially hard work, and it is hard to staff.' },
      ],
    },
    lab: {
      label: 'IN OUR LAB',
      title: 'See it, grasp it, sort it.',
      lead: 'A dual-arm robot picks out scrap spread on a desk one piece at a time and moves each to its place. No one is operating it.',
      caption: 'Autonomous run in our lab (real footage)',
      safety: 'Emergency stops act in hardware, not software.',
    },
    waitlist: {
      label: 'WAITLIST',
      title: 'Considering it for your site?\nJoin the waitlist.',
      body: 'We will contact you as soon as trials and deployments of the waste sorting robot open up.',
      button: 'Join the waitlist',
    },
    hiring: {
      title: 'We are hiring engineers to build this robot',
      body: 'We are looking for people to work on control, learning and mechanical design for robots that work on industrial waste sites.',
      button: 'See open roles',
    },
    backHome: 'Back to home',
  },
};

export function IndustrialWastePage() {
  const { locale } = useLocale();
  const l = useLocaleHref();
  const t = COPY[locale];
  const stat = translations[locale].laborBurden.stat;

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
              <img src={HERO_IMAGE} alt="" className="w-full h-full object-cover" />
            </div>
            <figcaption className="type-label text-carbon-muted mt-3">{t.aiCaption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Why it is still manual */}
      <section className={`${sectionPad} py-20 md:py-24 bg-canvas`}>
        <div className={sectionInner}>
          <div className="grid lg:grid-cols-[1fr_minmax(0,400px)] gap-12 lg:gap-20 items-end">
            <SectionHeading label={t.problem.label} title={t.problem.title} lead={t.problem.lead} />
            <div>
              <p className="type-label text-muted">{stat.label}</p>
              <div className="mt-6 grid grid-cols-2 border-t border-ink">
                <div className="pt-5 pr-4">
                  <p className="type-display text-[3rem] sm:text-[3.6rem] text-accent leading-none">{stat.waste}</p>
                  <p className="text-sm text-ink mt-3">{stat.wasteLabel}</p>
                </div>
                <div className="pt-5 pl-4 border-l border-hairline">
                  <p className="type-display text-[3rem] sm:text-[3.6rem] text-ink leading-none">{stat.all}</p>
                  <p className="text-sm text-ink mt-3">{stat.allLabel}</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-muted mt-5">{stat.source}</p>
            </div>
          </div>

          <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-ink">
            {t.problem.reasons.map((r, i) => (
              <li key={r.title} className="border-b border-hairline py-6 sm:pr-8">
                <p className="type-label text-accent">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="text-lg font-semibold text-ink mt-3">{r.title}</h3>
                <p className="text-[15px] leading-[1.85] text-muted mt-2">{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Lab footage */}
      <section className={`${sectionPad} py-20 md:py-24 bg-carbon text-canvas`}>
        <div className={`${sectionInner} grid md:grid-cols-[minmax(0,1fr)_minmax(0,360px)] gap-12 lg:gap-20 items-center`}>
          <div>
            <SectionHeading label={t.lab.label} title={t.lab.title} lead={t.lab.lead} tone="dark" />
            <p className="mt-8 text-sm leading-[1.9] text-carbon-muted max-w-xl">{t.lab.safety}</p>
          </div>
          <figure className="m-0 w-full max-w-[360px] mx-auto md:mx-0">
            <div className="overflow-hidden bg-carbon" style={{ aspectRatio: '320 / 568' }}>
              <video
                src={LAB_CLIP_SRC}
                poster={LAB_CLIP_POSTER}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="type-label text-carbon-muted mt-3">{t.lab.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Waitlist */}
      <section className={`${sectionPad} py-20 md:py-24 bg-canvas`}>
        <div className={sectionInner}>
          <SectionHeading label={t.waitlist.label} title={t.waitlist.title} lead={t.waitlist.body} />
          <a
            href={WAITLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnSolid} mt-10`}
          >
            {t.waitlist.button}
            <ArrowOut />
          </a>
        </div>
      </section>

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
