import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Footer } from '@/components/Footer/Footer';
import { CTASection } from '@/components/CTA';
import { useLocale, useLocaleHref } from '@/contexts/LocaleContext';
import { translations, type Locale } from '@/i18n/translations';
import { useSeo } from '@/seo/useSeo';
import { ArrowRight, SectionHeading, btnOutlineOnDark, sectionInner, sectionPad } from '@/components/ui';

/**
 * What we are building for industrial waste sorting, in more depth than the
 * home page's WasteFocusSection.
 *
 * Public-copy rules (company-vault 06Marketing/orboh-lp-revamp-log.md and
 * product-marketing-context.md §11): no customer or facility names, no prices,
 * no autonomous success counts. Waste sites have not cleared photography, so
 * every image on this page is AI-generated and captioned as such.
 */

const IMAGES = {
  hero: '/industrial-waste-hero.webp',
  grasp: '/industrial-waste-grasp.webp',
  walk: '/industrial-waste-walk.webp',
};

type Copy = {
  eyebrow: string;
  title: string;
  lead: string;
  aiCaption: string;
  problem: { label: string; title: string; lead: string; reasons: { title: string; body: string }[] };
  stack: {
    label: string;
    title: string;
    lead: string;
    columns: [string, string, string];
    rows: { stage: string; does: string; uses: string }[];
    safety: string;
  };
  progress: {
    label: string;
    title: string;
    items: { when: string; title: string; body: string }[];
  };
  hiring: { title: string; body: string; button: string };
  backHome: string;
};

const COPY: Record<Locale, Copy> = {
  ja: {
    eyebrow: 'DEVELOPMENT — INDUSTRIAL WASTE SORTING',
    title: '産業廃棄物の\n選別ロボットを\n開発しています。',
    lead:
      '産業廃棄物の中間処理施設では、床に広げた廃棄物から、人が手で1つずつ取り出して仕分けています。コンベアを前提にした選別ロボットは、この作業には入れません。Orbohは、扱う物や足場が毎日変わる現場で、人の手に残ってきたこの作業をロボットに置き換えるために開発を進めています。',
    aiCaption: 'イメージ（AI生成）',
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
    stack: {
      label: 'WHAT WE ARE BUILDING',
      title: '見分ける、掴む、歩く。\nそれ以外はルールと人が持つ。',
      lead: '学習したモデルに任せるのは、見分ける・掴む・全身を動かすところだけです。次に何を取るか、失敗したときにどうするかは、人が書いたルールで決めます。',
      columns: ['段階', 'やること', '使うもの'],
      rows: [
        { stage: '見分ける', does: '品目・位置・向きを判定し、掴んだ後にもう一度確かめる', uses: '物体検出・セグメンテーションのモデル' },
        { stage: '選ぶ', does: '次に取る1個と置き場を決める。取れる物がなければ次の場所へ', uses: 'ルール（状態機械）' },
        { stage: '掴む', does: '指定された1個に近づき、掴んで引き抜く', uses: '少ない手本で追加学習した VLA モデル' },
        { stage: '全身を動かす', does: 'しゃがんで拾う。持ったまま歩く。敷鉄板の上を歩く', uses: '強化学習による全身制御' },
        { stage: '移動する', does: '物のある場所まで行く。設置工事なしで既存の建屋に入る', uses: 'LiDAR による自己位置推定と経路計画' },
        { stage: '失敗を見つける', does: '滑った・時間切れ・判定の食い違いを検知し、手放す・掴み直す・飛ばす', uses: 'ルール' },
      ],
      safety:
        '非常停止はソフトを介さず、ハードウェアで止めます。例外のときは現場の人に知らせ、必要なときだけ人が遠隔で補助して、自律の作業に戻します。',
    },
    progress: {
      label: 'PROGRESS',
      title: 'これまでの取り組み',
      items: [
        {
          when: '2026年8月',
          title: '中間処理施設でのあら選別',
          body: '産業廃棄物の中間処理施設で、実物の混合廃棄物を対象に、ヒューマノイドを遠隔操作してあら選別を行いました。',
        },
        {
          when: '2026年11月',
          title: '処理施設での現場実証',
          body: '産業廃棄物の処理施設で、両腕ロボットが廃材を人の操作なしに掴んで運ぶ実証を行いました。',
        },
        {
          when: '開発中',
          title: '専用の歩行機とアタッチメント',
          body: '長尺物・重量物や、がれきの上での作業に向けて、専用の歩行ロボットと廃棄物用のアタッチメントを開発しています。',
        },
      ],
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
    title: 'We are building robots\nthat sort industrial waste.',
    lead:
      'At industrial waste processing facilities, waste is spread out on the floor and people pick through it by hand, one item at a time. Sorting robots built around conveyors cannot do this job. Orboh is developing robots to take over this work, on sites where the items and the footing change every day.',
    aiCaption: 'Illustration (AI-generated)',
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
    stack: {
      label: 'WHAT WE ARE BUILDING',
      title: 'See, grasp, walk.\nRules and people handle the rest.',
      lead: 'Learned models handle only seeing, grasping and moving the whole body. What to pick next and what to do when something fails are decided by rules people write.',
      columns: ['Stage', 'What it does', 'What it uses'],
      rows: [
        { stage: 'See', does: 'Identifies item type, position and orientation, and checks again after the grasp', uses: 'Object detection and segmentation models' },
        { stage: 'Choose', does: 'Picks the next item and where it goes; moves on when nothing is pickable', uses: 'Rules (a state machine)' },
        { stage: 'Grasp', does: 'Reaches the chosen item, grasps it and pulls it free', uses: 'A VLA model fine-tuned from a small number of demonstrations' },
        { stage: 'Move the body', does: 'Crouches to pick up, walks while carrying, walks on steel plates', uses: 'Whole-body control trained with reinforcement learning' },
        { stage: 'Get there', does: 'Travels to where the items are, inside existing buildings with no installation work', uses: 'LiDAR localization and path planning' },
        { stage: 'Catch failures', does: 'Detects slips, timeouts and mismatched checks; lets go, regrasps or skips', uses: 'Rules' },
      ],
      safety:
        'Emergency stops act in hardware, not software. On an exception the robot alerts the people on site, and a person assists remotely only when needed before the robot resumes on its own.',
    },
    progress: {
      label: 'PROGRESS',
      title: 'What we have done so far',
      items: [
        {
          when: 'August 2026',
          title: 'Rough sorting at a processing facility',
          body: 'At an industrial waste intermediate processing facility, we teleoperated a humanoid to rough-sort real mixed waste.',
        },
        {
          when: 'November 2026',
          title: 'On-site trial at a processing facility',
          body: 'At an industrial waste processing facility, a dual-arm robot grasped and carried scrap without a human operating it.',
        },
        {
          when: 'In development',
          title: 'A dedicated walking machine and attachments',
          body: 'For long and heavy items and for work on top of debris, we are developing a dedicated walking robot and attachments for waste.',
        },
      ],
    },
    hiring: {
      title: 'We are hiring engineers to build this robot',
      body: 'We are looking for people to work on control, learning and mechanical design for robots that work on industrial waste sites.',
      button: 'See open roles',
    },
    backHome: 'Back to home',
  },
};

function Figure({ src, alt, caption, className = '' }: { src: string; alt: string; caption: string; className?: string }) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="overflow-hidden bg-carbon" style={{ aspectRatio: '3 / 2' }}>
        <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
      </div>
      <figcaption className="type-label text-muted mt-3">{caption}</figcaption>
    </figure>
  );
}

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
          </div>
          <figure className="m-0">
            <div className="overflow-hidden bg-carbon" style={{ aspectRatio: '3 / 2' }}>
              <img src={IMAGES.hero} alt="" className="w-full h-full object-cover" />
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

      {/* What we are building */}
      <section className={`${sectionPad} py-20 md:py-24 bg-surface border-y border-hairline`}>
        <div className={sectionInner}>
          <SectionHeading label={t.stack.label} title={t.stack.title} lead={t.stack.lead} />

          <div className="mt-12 grid lg:grid-cols-[minmax(0,1fr)_380px] gap-12 items-start">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-t border-ink text-[15px]">
                <thead>
                  <tr className="border-b border-hairline">
                    {t.stack.columns.map((c) => (
                      <th key={c} className="type-label text-muted font-normal py-3 pr-4 align-bottom">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.stack.rows.map((r) => (
                    <tr key={r.stage} className="border-b border-hairline align-top">
                      <th scope="row" className="py-4 pr-4 font-semibold text-ink whitespace-nowrap">{r.stage}</th>
                      <td className="py-4 pr-4 leading-[1.8] text-ink">{r.does}</td>
                      <td className="py-4 leading-[1.8] text-muted text-sm">{r.uses}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-8 text-[15px] leading-[1.9] text-ink max-w-2xl">{t.stack.safety}</p>
            </div>
            <Figure src={IMAGES.grasp} alt="" caption={t.aiCaption} />
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className={`${sectionPad} py-20 md:py-24 bg-canvas`}>
        <div className={`${sectionInner} grid lg:grid-cols-[minmax(0,1fr)_380px] gap-12 items-start`}>
          <div>
            <SectionHeading label={t.progress.label} title={t.progress.title} />
            <ol className="mt-10 border-t border-ink">
              {t.progress.items.map((item) => (
                <li key={item.when} className="grid sm:grid-cols-[160px_1fr] gap-2 sm:gap-8 border-b border-hairline py-6">
                  <p className="type-label text-accent pt-1">{item.when}</p>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="text-[15px] leading-[1.85] text-muted mt-2">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Figure src={IMAGES.walk} alt="" caption={t.aiCaption} className="lg:mt-24" />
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
