import type { Locale } from '@/i18n/translations';

type Localized = Readonly<Record<Locale, string>>;

export type NewsItem = {
  /** Stable key for React; also handy when linking to a single item later. */
  key: string;
  /** ISO date, rendered as-is */
  date: string;
  tag: Localized;
  title: Localized;
  body: Localized;
  /** Outbound link for the item, when there is one. */
  url?: string;
  /** Link to a page on this site, as a locale-less path (e.g. '/field-trial'). */
  path?: string;
  /** Label for the link, when the default ("Event site") does not fit. */
  linkLabel?: Localized;
  /** Photo shown under the body, served from public/ (e.g. '/news/x.jpg'). */
  image?: { src: string; alt: Localized };
};

/** Hand-curated, newest first. Static so the prerenderer bakes it into the HTML. */
export const NEWS_ITEMS: readonly NewsItem[] = [
  {
    key: 'preseed-funding-2026-12-press-release',
    date: '2026-12-17',
    tag: { ja: 'プレスリリース', en: 'Press release' },
    title: {
      ja: 'インキュベイトファンドから6,000万円の資金調達を実施しました',
      en: 'We have raised JPY 60 million from Incubate Fund',
    },
    body: {
      ja: 'プレシードラウンドにおいて、インキュベイトファンド株式会社が運営するファンドから6,000万円の資金調達を実施しました。本調達により、産業廃棄物の手選別工程を担うロボットの開発・現場実証と、エンジニア採用を加速します。',
      en: 'In our pre-seed round, we have raised JPY 60 million from a fund managed by Incubate Fund. With this funding we will speed up the development and field trials of robots that take over the hand-sorting of industrial waste, and the hiring of engineers.',
    },
    url: 'https://prtimes.jp/main/html/rd/p/000000004.000187244.html',
    linkLabel: { ja: 'プレスリリースを見る', en: 'Read the press release' },
  },
  {
    key: 'preseed-funding-2026-12-nikkei',
    date: '2026-12-17',
    tag: { ja: 'メディア掲載', en: 'Media' },
    title: {
      ja: '日本経済新聞に資金調達の記事が掲載されました',
      en: 'Nikkei covered our funding',
    },
    body: {
      ja: '日本経済新聞の電子版に「産業廃棄物処理場向けロボットのOrboh、6000万円調達」が掲載されました。',
      en: 'The Nikkei ran an article on our JPY 60 million round, "産業廃棄物処理場向けロボットのOrboh、6000万円調達" (in Japanese).',
    },
    url: 'https://www.nikkei.com/article/DGXZQOUC159MJ0V11C26A2000000/',
    linkLabel: { ja: '記事を読む', en: 'Read the article' },
  },
  {
    key: 'nextech-week-2026-autumn-booth',
    date: '2026-11-13',
    tag: { ja: 'イベント', en: 'Event' },
    title: {
      ja: 'NexTech Week 2026【秋】に出展しました',
      en: 'We exhibited at NexTech Week 2026 Autumn',
    },
    body: {
      ja: '2026年11月11日から13日まで幕張メッセで開かれた NexTech Week 2026【秋】に出展し、産業廃棄物の選別とオクラの収穫にロボットを使う取り組みを紹介しました。12日と13日は Humanoid Hack Showcase に登壇した5チームと共同で出展し、13日にはブースでヒューマノイドの実機を動かしました。ブースにお越しいただいた皆さま、ありがとうございました。',
      en: 'We exhibited at NexTech Week 2026 Autumn at Makuhari Messe (November 11–13, 2026), showing our work on using robots to sort industrial waste and to harvest okra. On November 12 and 13 we shared the booth with the five teams that presented at the Humanoid Hack Showcase, and on November 13 we ran a humanoid robot live at the booth. Thank you to everyone who came by.',
    },
    image: {
      src: '/news/nextech-2026-11-booth.webp',
      alt: {
        ja: 'NexTech Week 2026【秋】の Orboh のブース。産業廃棄物の選別のポスターとヒューマノイドの実機の前に来場者が集まっている',
        en: 'The Orboh booth at NexTech Week 2026 Autumn, with visitors gathered by the industrial waste sorting poster and a humanoid robot',
      },
    },
  },
  {
    key: 'humanoid-hack-showcase-2026-11-report',
    date: '2026-11-11',
    tag: { ja: 'イベント', en: 'Event' },
    title: {
      ja: 'NexTech Week 2026【秋】で Humanoid Hack Showcase を開催しました',
      en: 'We held the Humanoid Hack Showcase at NexTech Week 2026 Autumn',
    },
    body: {
      ja: '11月11日、幕張メッセの NexTech Week 2026【秋】の共創企画「The Circle」で Humanoid Hack Showcase を開催しました。ヒューマノイドハッカソン「Humanoid Hack」の各回から選ばれた5チームが、ハッカソンで作ったものをヒューマノイドの実機でデモしました。BLACK AI は餅つき、WAZA は家具の組み立て、MotionLink は介護施設での集団体操のリード、Rescue G1 は瓦礫の中での被災者の捜索、Arvione AI は介護施設での見守りです。登壇チームによるパネルディスカッションと、来場者投票によるオーディエンス賞もあわせて行いました。ご協賛いただいた GA Robotics 様、ゼアーレボ様、ライフタイムサポート様、会場をご提供いただいた RX Japan の皆さま、ありがとうございました。次回の Humanoid Hack Tokyo 3 は12月19日・20日に物流をテーマに開催します。',
      en: 'On November 11 we held the Humanoid Hack Showcase in "The Circle", the co-creation program of NexTech Week 2026 Autumn at Makuhari Messe. Five teams selected from across the Humanoid Hack hackathon series demoed what they built on real humanoid robots: BLACK AI pounded mochi, WAZA assembled furniture, MotionLink led group exercises for a care home, Rescue G1 searched rubble for disaster victims, and Arvione AI watched over care home residents. The program also included a panel discussion with the presenting teams and an audience award decided by visitor vote. Thank you to our sponsors GA Robotics, There Rebo and Lifetime Support, and to RX Japan for providing the venue. The next edition, Humanoid Hack Tokyo 3, takes place on December 19–20 with logistics as its theme.',
    },
    url: 'https://www.nextech-week.jp/autumn/ja-jp/visit/circle.html',
    linkLabel: { ja: 'The Circle のページを見る', en: 'See The Circle page' },
    image: {
      src: '/news/showcase-2026-11-teams.webp',
      alt: {
        ja: 'Humanoid Hack Showcase の登壇チームと運営メンバーが、イベントの横断幕を持って並んだ集合写真',
        en: 'The presenting teams and organizers of the Humanoid Hack Showcase holding the event banner',
      },
    },
  },
  {
    key: 'nextech-week-2026-autumn-showcase',
    date: '2026-10-29',
    tag: { ja: 'イベント', en: 'Event' },
    title: {
      ja: 'NexTech Week 2026【秋】で Humanoid Hack Showcase を主催します',
      en: 'We are hosting the Humanoid Hack Showcase at NexTech Week 2026 Autumn',
    },
    body: {
      ja: '2026年11月11日から13日まで幕張メッセで開かれる NexTech Week 2026【秋】の共創企画「The Circle」で、11月11日に Humanoid Hack Showcase を主催します。ヒューマノイドハッカソン「Humanoid Hack」シリーズの各回から選ばれた5チームが、ハッカソンで開発した成果をヒューマノイドの実機でデモします。来場者投票によるオーディエンス賞、登壇チームによるパネルディスカッション、ネットワーキングもあわせて行います。主催の RX Japan がプレスリリースで発表しました。',
      en: 'On November 11 we are hosting the Humanoid Hack Showcase in "The Circle", the co-creation program of NexTech Week 2026 Autumn at Makuhari Messe (November 11–13, 2026). Five teams selected from across the Humanoid Hack hackathon series will demo what they built on real humanoid robots. The day also includes an audience award decided by visitor vote, a panel discussion with the presenting teams, and networking. RX Japan, the organizer of NexTech Week, announced the program in a press release.',
    },
    url: 'https://prtimes.jp/main/html/rd/p/000002219.000026157.html',
    linkLabel: { ja: 'プレスリリースを見る', en: 'Read the press release' },
  },
  {
    key: 'field-trial-plan-2026',
    date: '2026-10-15',
    tag: { ja: 'お知らせ', en: 'Company' },
    title: {
      ja: '現場実証プランを公開しました',
      en: 'We have published our field trial plan',
    },
    body: {
      ja: 'ヒューマノイドをあなたの現場で短期間動かし、何ができるかを全身テレオペで確かめる現場実証プランを公開しました。無料の打ち合わせは最大3回、その後の進め方と料金、実証後にお渡しするレポートの中身をまとめています。',
      en: 'We have published our field trial plan: a short trial in which we run a humanoid on your site by full-body teleoperation to see what it can do there. It sets out the up-to-three free meetings, the options and prices that follow, and what the report you receive after the trial contains.',
    },
    path: '/field-trial',
    linkLabel: { ja: 'プランを見る', en: 'See the plan' },
  },
  {
    key: 'kitakyushu-office-2026',
    date: '2026-10-08',
    tag: { ja: 'お知らせ', en: 'Company' },
    title: {
      ja: '北九州オフィスを開設しました',
      en: 'We have opened our Kitakyushu office',
    },
    body: {
      ja: '福岡県北九州市戸畑区、九州工業大学のインキュベーション施設「未来テラス」に北九州オフィスを開設しました。創業メンバー3人の出身校でもある九工大のそばで、ヒューマノイドロボットのハードウェア開発と現場実装を進めます。',
      en: 'Orboh has opened its Kitakyushu office at Mirai Terrace, the incubation facility of Kyushu Institute of Technology in Tobata, Kitakyushu, Fukuoka. All three founders are Kyutech graduates, and the new office is where we will build humanoid robot hardware and prepare it for deployment in the field.',
    },
  },
  {
    key: 'junctionx-kyutech-2026-judge',
    date: '2026-09-27',
    tag: { ja: 'イベント', en: 'Event' },
    title: {
      ja: 'CTO 上田康太が JunctionX Kyutech 2026 の審査員を務めました',
      en: 'Our CTO Kota Ueda served as a judge at JunctionX Kyutech 2026',
    },
    body: {
      ja: 'フィンランド発祥の国際ハッカソン JUNCTION の九州工業大学版として、2026年9月25日から27日まで九工大戸畑キャンパスで開催された JunctionX Kyutech 2026 に、CTO 上田康太が審査員として参加しました。日本・中国・韓国・マレーシア・インドなどから47人が参加して13チームを編成し、「Hack the Physical World」トラックではヒューマノイドロボット Unitree G1 を使って農作業の支援に取り組みました。',
      en: 'JUNCTION is an international hackathon that started in Finland. Its Kyushu Institute of Technology edition ran September 25–27, 2026 on the Tobata campus, and Kota Ueda, CTO of Orboh, sat on the judging panel. 47 participants from Japan, China, Korea, Malaysia, India and elsewhere formed 13 teams, and the "Hack the Physical World" track had them work on agricultural tasks with a Unitree G1 humanoid.',
    },
    url: 'https://www.kyutech.ac.jp/whats-new/topics/entry-12396.html',
  },
];
