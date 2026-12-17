import type { Locale } from '@/i18n/translations';
import { href, routeExists, LOCALES } from '@/i18n/routing';

// The apex 308-redirects to www, so www is the canonical host. Pointing
// canonical/hreflang/sitemap at the apex would send every signal through a
// redirect.
export const SITE_URL = 'https://www.orboh.com';
// JPEG rather than WebP: some link-preview crawlers (LINE, older Facebook and
// LinkedIn scrapers) do not render WebP.
export const DEFAULT_OG_IMAGE = '/og-image-teleop.jpg';
export const DEFAULT_OG_IMAGE_SIZE = { width: 1200, height: 630 };

export type PageMeta = {
  title: string;
  description: string;
  /** Absolute path under the site root, e.g. '/og-image-teleop.jpg' */
  ogImage?: string;
  /** Pixel size of ogImage; defaults to DEFAULT_OG_IMAGE_SIZE (1200x630) */
  ogImageSize?: { width: number; height: number };
  /** 'summary' shows the image as a small square thumbnail, e.g. a logo; defaults to 'summary_large_image' */
  twitterCard?: 'summary' | 'summary_large_image';
  /** Keep the page reachable but out of the index — used for pages with no content yet */
  noindex?: boolean;
  /** Emitted as an Article JSON-LD block instead of the site-wide Organization one */
  article?: {
    headline: string;
    datePublished: string;
    dateModified: string;
    author: string;
  };
};

const EN_HOME_DESCRIPTION =
  'Orboh replaces the heavy work left to human hands on sites where the materials and footing change every day. Our focus is sorting industrial waste; we have also put robots to work in construction and agriculture.';

const JA_HOME_DESCRIPTION =
  'Orbohは、扱う物や足場が毎日変わる現場で、人の手に残ってきた重労働をロボットに置き換える会社です。いま最も力を入れているのは産業廃棄物の選別。建設・農業の現場でもロボットを動かしてきました。';

/** Route path (locale-free, '' = home) -> meta, per locale. */
export const PAGE_META: Record<Locale, Record<string, PageMeta>> = {
  en: {
    '': {
      title: 'Orboh – Robots for Heavy Work, Starting with Industrial Waste',
      description: EN_HOME_DESCRIPTION,
    },
    fleetseek: {
      title: 'FleetSeek — The knowledge network for Physical AI | Orboh',
      description:
        'FleetSeek is the knowledge network for Physical AI. Robots and their engineers document what they debug once, so no other team gets stuck on the same problem twice.',
    },
    humanoidhack: {
      title: 'Humanoid Hackathon — Humanoid Hack by Orboh',
      description:
        'Humanoid Hack is a humanoid hackathon series: teams build on real Unitree G1 humanoids over a weekend. Free to enter. Past editions in Tokyo, winning projects, FAQ and how to join.',
    },
    'humanoidhack/hackathon': {
      title: 'Hackathon Guide — Humanoid Hack Tokyo 3 | Humanoid hackathon',
      description:
        'Humanoid Hack Tokyo 3, December 19–20, 2026 at GMO Humanoid Lab, Shibuya: the logistics theme, how to apply as a team, the two-day schedule, submissions and rules.',
    },
    hiring: {
      title: 'Careers — Open roles at Orboh, Inc.',
      description:
        'Open roles at Orboh, Inc.: engineers who build robots for heavy work, starting with industrial waste sorting, plus part-time roles in Tokyo. Full postings and the application form are on our careers page.',
      ogImage: '/og-image-hiring.png',
      ogImageSize: { width: 1024, height: 1024 },
      twitterCard: 'summary',
    },
    company: {
      title: 'Company — Orboh, Inc.',
      description:
        'Company profile of Orboh, Inc.: founded May 2026, headquartered in Kitakyushu, Fukuoka, with offices in Chiyoda, Tokyo and at Mirai Terrace, the Kyushu Institute of Technology incubation facility in Kitakyushu.',
    },
    insights: {
      title: 'Insights — Field notes on humanoid robotics | Orboh',
      description:
        'Reports from the field by the Orboh engineering team: humanoid robot deployments, the supply chain behind them, and what actually works on real sites.',
    },
    'insights/okra-harvest': {
      title: 'Making a Humanoid Harvest Okra Outdoors — A 70-Day PoC | Orboh',
      description:
        'A field report from our humanoid okra harvesting PoC with Toyota Auto Body Research. Which of the eight harvest steps a learned policy actually drives, how episode length caps the training data you can inspect, and what outdoor operation costs the machine.',
      ogImage: '/og-image-agri.jpg',
      article: {
        headline: 'Making a humanoid harvest okra outdoors',
        datePublished: '2026-09-17',
        dateModified: '2026-09-17',
        author: 'Orboh',
      },
    },
    'industrial-waste': {
      title: 'Robots for Industrial Waste Sorting — What We Are Building | Orboh',
      description:
        'Orboh is developing robots that sort industrial waste spread out on the floor, a job conveyor-based sorting robots cannot do. Why the work is still manual, how the robot sees, grasps and walks, and what we have done on site so far.',
      ogImage: '/og-image-industrial-waste.jpg',
    },
    'field-trial': {
      title: 'Humanoid Field Trial Service — Put a Humanoid to Work on Your Site for Three Days | Orboh',
      description:
        'Orboh’s humanoid field trial service: up to three free meetings, then either a full-body teleoperation trial on your site (¥100,000 a day + ¥100,000 preparation) or an advisory contract. The trial report lets you decide the next step within two weeks.',
      // Out of the index until the advisory fee is settled (two options still on the table).
      noindex: true,
    },
  },
  ja: {
    '': {
      title: 'Orboh（オルボー）| 重労働の現場をロボットで — 産業廃棄物の選別から',
      description: JA_HOME_DESCRIPTION,
    },
    fleetseek: {
      title: 'FleetSeek — Physical AIのための知識ネットワーク | Orboh',
      description:
        'FleetSeekはPhysical AIのための知識ネットワークです。ロボットとエンジニアがデバッグの記録を共有し、同じ問題で二度詰まらない環境をつくります。',
    },
    humanoidhack: {
      title: 'ヒューマノイドハッカソン Humanoid Hack | Orboh主催・参加費無料',
      description:
        'ヒューマノイドハッカソン「Humanoid Hack」はUnitree G1の実機で開発するハッカソンシリーズです。Orboh主催・参加費無料。東京・渋谷での開催実績、受賞テーマ、次回の開催予定と参加方法。',
    },
    'humanoidhack/hackathon': {
      title: 'ハッカソン概要 — ヒューマノイドハッカソン Humanoid Hack Tokyo 3',
      description:
        'Humanoid Hack Tokyo 3（2026年12月19日・20日、GMO ヒューマノイド・ラボ）のテーマ・チームでの応募方法・2日間のスケジュール・成果物の提出・ルールをまとめています。',
    },
    hiring: {
      title: '採用情報 — 株式会社Orboh（オルボー）の求人一覧',
      description:
        '株式会社Orboh（オルボー）の採用情報。産業廃棄物の選別をはじめ、重労働の現場で働くロボットを作るエンジニアと、東京のアルバイトを募集しています。募集要項と応募フォームは採用ページにあります。',
      ogImage: '/og-image-hiring.png',
      ogImageSize: { width: 1024, height: 1024 },
      twitterCard: 'summary',
    },
    company: {
      title: '会社概要 | 株式会社Orboh（オルボー）',
      description:
        '株式会社Orbohの会社概要。2026年5月設立、本店は福岡県北九州市戸畑区。東京オフィスは東京都千代田区、北九州オフィスは九州工業大学のインキュベーション施設「未来テラス」にあります。',
    },
    insights: {
      title: 'Insights — ヒューマノイド実装の現場レポート | Orboh',
      description:
        'Orbohのエンジニアによる現場レポート。ヒューマノイドロボットの実装、その裏側にあるサプライチェーン、実際に現場で機能したことを記録しています。',
    },
    'insights/shenzhen-robotics': {
      title: '深圳のロボット産業はいまどうなっているか — 企業・展示会・部品調達の現在地',
      description:
        '深圳のロボット産業を構造で捉えるレポート。ヒューマノイドメーカーの分布、China Hi-Tech Fairで見えた産業レイヤ、ロボット6S店という流通形態、華強北での部品調達まで、現地で確認した内容をまとめました。',
      article: {
        headline: '深圳のロボット産業はいまどうなっているか',
        datePublished: '2026-08-09',
        dateModified: '2026-08-09',
        author: 'Orboh',
      },
    },
    'insights/okra-harvest': {
      title: 'ヒューマノイドに屋外でオクラを収穫させる — 70日のPoCで分かったこと | Orboh',
      description:
        'トヨタ車体研究所と共同で取り組んだ、ヒューマノイドによるオクラ収穫PoCの現場レポート。8工程のうちAIに任せたのはどこか、学習データの品質をどう管理したか、屋外という条件が実装に何を持ち込むかを、70日間の開発から整理しました。',
      ogImage: '/og-image-agri.jpg',
      article: {
        headline: 'ヒューマノイドに屋外でオクラを収穫させる',
        datePublished: '2026-09-17',
        dateModified: '2026-09-17',
        author: 'Orboh',
      },
    },
    'industrial-waste': {
      title: '産業廃棄物の選別ロボット — 産廃の手選別・土間選別をロボットで | Orboh',
      description:
        'Orbohは、産業廃棄物の中間処理施設で人が手で行っている選別（手選別・土間選別）を担うロボットを開発しています。コンベア式の選別ロボットが入れない床の上の作業が、なぜ今も人の手に頼っているのか、見分ける・掴む・歩くの仕組み、これまでの現場での取り組みを紹介します。',
      ogImage: '/og-image-industrial-waste.jpg',
    },
    'field-trial': {
      title: 'ヒューマノイド現場実証サービス — あなたの現場で3日動かす | Orboh',
      description:
        'Orbohのヒューマノイド現場実証サービス。無料の打ち合わせは最大3回、その後は全身テレオペによる現場実証（人日10万円＋準備10万円）か顧問契約。実証後のレポートで次の一手を2週間以内に決めます。',
      // Out of the index until the advisory fee is settled (two options still on the table).
      noindex: true,
    },
  },
};

export function getMeta(path: string, locale: Locale): PageMeta {
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '');
  return PAGE_META[locale][clean] ?? PAGE_META[locale][''];
}

export type Alternate = { hrefLang: string; url: string };

/**
 * hreflang set for a page. Locale-only routes (the Shenzhen report) and pages
 * excluded from the index get no alternates — pointing hreflang at a noindex
 * page contradicts itself.
 */
export function getAlternates(path: string): Alternate[] {
  const available = LOCALES.filter(
    (locale) => routeExists(path, locale) && !getMeta(path, locale).noindex
  );
  if (available.length < 2) return [];
  const alternates: Alternate[] = available.map((locale) => ({
    hrefLang: locale,
    url: `${SITE_URL}${href(path, locale)}`,
  }));
  alternates.push({ hrefLang: 'x-default', url: `${SITE_URL}${href(path, 'en')}` });
  return alternates;
}
