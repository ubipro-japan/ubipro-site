// PROSKU sales-email landing page copy (Japanese / English).
// Shared only by direct link (noindex). Same rules as the main PROSKU page:
// no personal names, no real facility names, no wording that implies licensed
// filing services or guaranteed outcomes.
// Every figure below comes from an official source named in the copy:
//  - 東京都福祉局 指導監査部「認可外保育施設の立入調査について」(令和8年度) p6, p9, p15, p16
//  - 東京都福祉局「認可外保育施設の運営について」(令和8年度) p13-14
//  - 東京都 チラシ (令和6年10月以降の無償化の扱い)

import type { Lang } from "@/pages/prosku/content";

interface Card {
  icon: string;
  title: string;
  desc: string;
  image?: string;
  imageAlt?: string;
  imagePos?: string;
}

export interface OfferCopy {
  offerBadge: string;
  offerBadgeMain: string;
  offerDeadline: string;
  heroTitle: string;
  heroTitleMark: string;
  heroLead: string;
  ctaConsult: string;
  ctaOffer: string;
  heroChips: string[];

  realityLabel: string;
  realityTitle: string;
  realityLead: string;
  reality: Card[];

  dataLabel: string;
  dataTitle: string;
  dataLead: string;
  dataTotals: { value: string; label: string }[];
  dataListTitle: string;
  dataList: { count: string; kind: string; text: string }[];
  dataNote: string;
  dataSource: string;

  baLabel: string;
  baTitle: string;
  baBefore: string;
  baAfter: string;
  baRows: { scene: string; before: string; after: string }[];
  baImageBeforeAlt: string;
  baImageAfterAlt: string;

  visionLabel: string;
  visionTitle: string;
  visionLead: string;
  vision: Card[];

  howLabel: string;
  howTitle: string;
  reportTag: string;
  reportTitle: string;
  reportMeta: string;
  reportItems: { status: "done" | "action" | "next"; text: string }[];
  reportCaption: string;
  calendarTitle: string;
  calendar: { when: string; what: string }[];
  calendarSource: string;

  servicesLabel: string;
  servicesTitle: string;
  services: Card[];
  strengths: Card[];

  offerLabel: string;
  offerTitle: string;
  offerLead: string;
  plans: {
    name: string;
    regular: string;
    offer: string;
    unit: string;
    note: string;
    desc: string;
    tag?: string;
    features?: string[];
    recommended?: boolean;
  }[];
  offerTerms: string[];
  recommendedLabel: string;
  entryLabel: string;

  flowLabel: string;
  flowTitle: string;
  flow: Card[];

  faqLabel: string;
  faqTitle: string;
  faq: { q: string; a: string }[];

  formLabel: string;
  formTitle: string;
  formLead: string;
  formSubmit: string;
}

export const offerCopy: Record<Lang, OfferCopy> = {
  ja: {
    offerBadge: "このページからの問合せ・お申し込み限定",
    offerBadgeMain: "【 初回10%オフ 】",
    offerDeadline: "2027年2月28日までのお申し込み",
    heroTitle: "書類に追われる毎日から\n子どもと向き合う\nスクール運営へ",
    heroTitleMark: "子どもと向き合う",
    heroLead:
      "英語で運営するプリスクールの、立入調査・届出・毎月の記録。日本の行政事務を整えるお手伝いをし、進み具合を英語でご報告します。",
    ctaConsult: "無料相談をはじめる（1分）",
    ctaOffer: "料金を見る",
    heroChips: ["英語でご報告", "事務歴10年以上"],

    realityLabel: "The Reality",
    realityTitle: "英語で運営するスクールが抱えやすい負担",
    realityLead: "教育の質を高めたいときほど、日本語の行政事務が時間と気持ちを奪っていきます。",
    reality: [
      {
        icon: "ri-search-eye-line",
        title: "毎年やってくる立入調査",
        desc: "立入調査は原則として毎年度1回以上。当日は出勤簿、避難訓練の記録、健康診断の記録など、多くの書類が確認されます。",
      },
      {
        icon: "ri-translate",
        title: "日本語で届く通知と期限",
        desc: "調査の実施通知や結果の通知は日本語で届きます。10月1日を基準日とする運営状況報告などの期限も、日本語で確認が必要です。",
      },
      {
        icon: "ri-user-unfollow-line",
        title: "日本語の事務を1人に頼っている",
        desc: "担当者が休む・辞めると、手順も書類の場所もわからなくなる。日本語で行政対応できる人を、すぐに見つけられますか。",
      },
      {
        icon: "ri-award-line",
        title: "証明書と保護者の無償化",
        desc: "令和6年10月以降、指導監督基準を満たす旨の証明書がない施設は、保育料無償化の対象外です。",
      },
      {
        icon: "ri-heart-pulse-line",
        title: "保健まわりの記録",
        desc: "職員や子どもの健康診断、調理担当の検便など。保育とは別に、定期的な確認と記録が必要です。",
      },
      {
        icon: "ri-time-line",
        title: "オーナーの時間が書類に消える",
        desc: "カリキュラム、先生の採用と育成、保護者との関係づくり。本当に時間を使いたいことが、後回しになっていませんか。",
      },
    ],

    dataLabel: "By the Numbers",
    dataTitle: "令和7年度の\n立入調査で出た指摘",
    dataLead: "東京都内の認可外保育施設に対する立入調査の結果です。指摘の中には、日々の運営や書類の整備にかかわるものが多く含まれます。",
    dataTotals: [
      { value: "240", label: "文書指摘（延べ件数）" },
      { value: "232", label: "口頭指導（延べ件数）" },
    ],
    dataListTitle: "日々の運営・書類にかかわる指摘の例",
    dataList: [
      { count: "14", kind: "文書指摘", text: "職員の勤務状況が確認できる書類が備えられていない" },
      { count: "20", kind: "文書指摘", text: "緊急通報訓練が1年以内に1回も実施されていない" },
      { count: "33", kind: "口頭指導", text: "避難・消火訓練が毎月実施されていない" },
      { count: "39", kind: "口頭指導", text: "サービス利用者に交付する書面の内容が不十分" },
    ],
    dataNote: "令和7年度速報。都内の認可外保育施設全体の数字で、英語で運営する施設に限ったものではありません。",
    dataSource: "出典：東京都福祉局 指導監査部「認可外保育施設の立入調査について」（令和8年度）",

    baLabel: "Before / After",
    baTitle: "PROSKUが入ると毎月がこう変わります",
    baBefore: "これまで",
    baAfter: "PROSKUと一緒なら",
    baRows: [
      {
        scene: "都・区から通知が届いたとき",
        before: "翻訳して、何の書類で締切はいつかを調べるところから。",
        after: "要点・締切・必要な対応が、英語で手元に届きます。",
      },
      {
        scene: "立入調査の前",
        before: "何が足りないのか分からず、直前まで落ち着かない。",
        after: "点検済みの書類と記録で、落ち着いて当日を迎えられます。",
      },
      {
        scene: "毎月の記録",
        before: "担当者の頭の中とパソコンの中にだけある。",
        after: "誰が見ても分かる形で、毎月そろえやすくなります。",
      },
      {
        scene: "保護者から無償化の質問",
        before: "提供証明書や請求書の準備に、毎回時間がかかる。",
        after: "必要な書類の準備が整い、安心して答えられます。",
      },
      {
        scene: "事務担当が辞めたら",
        before: "手順も書類の場所も分からず、業務が滞りがち。",
        after: "手順と記録が残っているので、引き継ぎやすくなります。",
      },
    ],
    baImageBeforeAlt: "書類の山を前に机で作業する人",
    baImageAfterAlt: "子どもと一緒に絵本を読む先生",

    visionLabel: "Imagine",
    visionTitle: "書類の心配を手放したら\nどんなスクールをつくりますか",
    visionLead: "行政事務を任せられる相手がいると、オーナーの時間と気持ちは、本来の仕事に戻ってきます。",
    vision: [
      {
        icon: "ri-lightbulb-flash-line",
        image: "/images/prosku-offer/vision-owner.webp",
        imageAlt: "明るい教室でノートパソコンに向かい授業を計画する女性",
        title: "教育を磨くオーナーに",
        desc: "カリキュラムや教育方針を考える時間が、書類の確認に奪われなくなります。",
      },
      {
        icon: "ri-team-line",
        image: "/images/prosku-offer/vision-team.webp",
        imageAlt: "笑顔で子どもと一緒に絵を描く先生",
        title: "先生が保育に集中できるチームに",
        desc: "先生たちが慣れない日本語の書類に追われず、子どもと向き合えます。",
      },
      {
        icon: "ri-parent-line",
        image: "/images/prosku-offer/vision-parent.webp",
        imagePos: "50% 8%",
        imageAlt: "笑顔で話す先生と保護者、そばに立つ女の子",
        title: "保護者に信頼されるスクールに",
        desc: "証明書や無償化の質問にも、落ち着いて答えられるようになります。",
      },
      {
        icon: "ri-rocket-2-line",
        image: "/images/prosku-offer/vision-space.webp",
        imagePos: "50% 70%",
        imageAlt: "窓から光が入る明るい保育室",
        title: "次の一手を考えられる余裕を",
        desc: "新しいクラスや次の拠点など、スクールの未来を考える時間が生まれます。",
      },
    ],

    howLabel: "How It Works",
    howTitle: "毎月の英語レポートで「いま」が分かる",
    reportTag: "SAMPLE",
    reportTitle: "Monthly Compliance Report",
    reportMeta: "Sample Preschool · November",
    reportItems: [
      { status: "done", text: "Fire and evacuation drill recorded for this month" },
      { status: "done", text: "Staff attendance records checked and up to date" },
      { status: "action", text: "Decision needed: date for the kitchen staff stool test" },
      { status: "next", text: "Next: prepare documents for the annual inspection" },
    ],
    reportCaption: "レポートのイメージです。実際の項目は施設の状況に合わせて決めます。",
    calendarTitle: "1年の流れ（東京都の場合の一例）",
    calendar: [
      { when: "毎月", what: "記録の点検と整備、英語でのご報告" },
      { when: "10月1日（基準日）", what: "運営状況報告の準備（毎年）" },
      { when: "実施通知が届いたら", what: "立入調査に向けた書類・記録の点検" },
      { when: "調査の結果通知後", what: "指摘があった場合、改善状況報告書の準備（原則30日以内）" },
    ],
    calendarSource:
      "出典：東京都福祉局「認可外保育施設の立入調査について」「認可外保育施設の運営について」（令和8年度）。区が窓口となる地域では、区の案内をご確認ください。",

    servicesLabel: "What We Do",
    servicesTitle: "お任せいただけること",
    services: [
      { icon: "ri-calendar-schedule-line", title: "年間の行政スケジュール管理", desc: "報告・届出・調査の予定を一覧にし、期限前にお知らせします。" },
      { icon: "ri-clipboard-line", title: "立入調査の準備", desc: "必要な書類と記録を点検し、不足と直し方を整理します。" },
      { icon: "ri-file-text-line", title: "運営状況報告・届出の準備", desc: "必要書類の洗い出しと記入内容の確認で、準備を支援します。" },
      { icon: "ri-folder-chart-line", title: "毎月の記録の整備", desc: "職員配置・保育・保健の記録をそろえる作業を支援します。" },
      { icon: "ri-bill-line", title: "提供証明書・請求書の準備", desc: "施設名義で発行する提供証明書と請求書の作成事務を支援します。" },
      { icon: "ri-mail-check-line", title: "オーナーへの英語での報告", desc: "進み具合と、判断していただきたい点を英語でまとめます。" },
    ],
    strengths: [
      { icon: "ri-nurse-line", title: "看護師資格をもつスタッフが担当", desc: "健康観察・感染症・アレルギーなど、保健まわりの記録にも対応します。" },
      { icon: "ri-building-2-line", title: "英語系認可外保育施設での実務経験", desc: "都内の英語系認可外保育施設で3年間、運営事務と立入調査対応を担当しました。" },
    ],

    offerLabel: "Special Offer",
    offerTitle: "このページからのお申し込みは初回10%オフ",
    offerLead: "メールでご案内した方への特典です。",
    plans: [
      {
        name: "準備診断",
        regular: "50,000円",
        offer: "45,000",
        unit: "円",
        note: "税別・1回",
        desc: "書類・記録・スケジュールを確認し、足りない点と優先順位をまとめます。",
      },
      {
        name: "スタンダード",
        tag: "準備まで伴走型",
        regular: "月150,000円〜",
        offer: "135,000",
        unit: "円〜（初月）",
        note: "税別",
        desc: "立入調査や届出まで、行政事務をまとめて任せたい園に。",
        features: ["立入調査の準備", "運営状況報告・届出の準備", "提供証明書・請求書の発行支援", "保健記録の整備（看護師資格をもつスタッフ）"],
        recommended: true,
      },
    ],
    offerTerms: [
      "2027年2月28日までに、このページのフォームから無料相談をお申し込みいただき、その後ご契約いただいた方が対象です。",
      "割引は初回のお支払い1回分（準備診断の料金、またはスタンダードの初月分）に適用します。",
      "月額は目安です。園児数・園数とお任せいただく範囲により、ご相談のうえお見積もりします。",
    ],
    recommendedLabel: "おすすめ",
    entryLabel: "まずはここから",

    flowLabel: "Getting Started",
    flowTitle: "はじめ方",
    flow: [
      { icon: "ri-video-chat-line", title: "無料30分オンライン相談", desc: "現状とお困りごとをうかがいます。日本語・英語どちらでも。" },
      { icon: "ri-survey-line", title: "準備診断", desc: "書類と記録を確認し、足りない点と優先順位をお渡しします。" },
      { icon: "ri-loop-right-line", title: "スタンダードのスタート", desc: "毎月の記録と行政スケジュールを、英語の報告つきで支援します。" },
    ],

    faqLabel: "FAQ",
    faqTitle: "よくあるご質問",
    faq: [
      {
        q: "オーナーが日本語を話せなくても大丈夫ですか？",
        a: "はい。ご相談もご報告も英語で行います。日本語の通知や書類の内容は、要点を英語でお伝えします。",
      },
      {
        q: "書類の提出まで任せられますか？",
        a: "都・区への提出は施設から行っていただきます。PROSKUは、必要書類の洗い出しと記入内容の確認で準備を支援します。",
      },
      {
        q: "立入調査の結果は約束してもらえますか？",
        a: "結果をお約束することはできません。指導監督基準に沿って書類と記録が整うよう、事前の点検と準備を支援します。",
      },
      {
        q: "都と区のどちらとやりとりしますか？",
        a: "児童相談所を設置している区では、区が窓口になります。施設の所在地に合わせて確認します。",
      },
    ],

    formLabel: "Free Consultation",
    formTitle: "無料30分オンライン相談",
    formLead: "現状をうかがい、何から始めるとよいかを日本語・英語でご提案します。",
    formSubmit: "無料相談を申し込む",
  },

  en: {
    offerBadge: "Exclusive to inquiries and applications from this page",
    offerBadgeMain: "10% OFF your first payment",
    offerDeadline: "Apply by February 28, 2027",
    heroTitle: "From chasing paperwork\nto a school built\naround children",
    heroTitleMark: "around children",
    heroLead:
      "Inspections, notifications and monthly records for your English-language Ninkagai (non-accredited) childcare facility: PROSKU helps keep the Japanese government paperwork in order and reports to you in English.",
    ctaConsult: "Start your free consultation (1 min)",
    ctaOffer: "See pricing",
    heroChips: ["Reports in English", "10+ years in admin"],

    realityLabel: "The Reality",
    realityTitle: "The load English-language preschools carry",
    realityLead: "Japanese government paperwork takes time and attention, often just when you want to focus on teaching.",
    reality: [
      {
        icon: "ri-search-eye-line",
        title: "An inspection every year",
        desc: "Inspections take place, as a rule, at least once every fiscal year. Inspectors check many records, from attendance sheets to drill logs and health checks.",
      },
      {
        icon: "ri-translate",
        title: "Notices and deadlines in Japanese",
        desc: "Inspection notices and results arrive in Japanese, and deadlines such as the annual operation report (as of October 1) must be checked in Japanese too.",
      },
      {
        icon: "ri-user-unfollow-line",
        title: "One person holds all the Japanese admin",
        desc: "When that person is away or leaves, nobody knows the steps or where the files are. Could you find someone who handles Japanese admin right away?",
      },
      {
        icon: "ri-award-line",
        title: "The certificate and the fee subsidy",
        desc: "Since October 2024, families can receive the childcare fee subsidy only if the preschool holds the certificate of meeting the guidance standards.",
      },
      {
        icon: "ri-heart-pulse-line",
        title: "Health records",
        desc: "Health checks for staff and children, stool tests for kitchen staff and more: all need regular checking and recording, on top of daily care.",
      },
      {
        icon: "ri-time-line",
        title: "Your time disappears into paperwork",
        desc: "Curriculum, hiring and training teachers, building trust with parents: is the work that matters most being pushed back?",
      },
    ],

    dataLabel: "By the Numbers",
    dataTitle: "What inspections found in FY2025",
    dataLead: "These are inspection results for Ninkagai facilities across Tokyo. Many findings relate to daily operations and documents.",
    dataTotals: [
      { value: "240", label: "Written findings (total)" },
      { value: "232", label: "Verbal guidance (total)" },
    ],
    dataListTitle: "Examples from daily operations and documents",
    dataList: [
      { count: "14", kind: "Written", text: "No records showing staff working hours" },
      { count: "20", kind: "Written", text: "No emergency call drill in the past year" },
      { count: "33", kind: "Verbal", text: "Fire and evacuation drills not held every month" },
      { count: "39", kind: "Verbal", text: "Documents given to families are incomplete" },
    ],
    dataNote: "Preliminary figures for FY2025, covering all Ninkagai facilities in Tokyo, not only English-language preschools.",
    dataSource: "Source: Tokyo Metropolitan Government, Bureau of Social Welfare, 「認可外保育施設の立入調査について」 (FY2026, Japanese)",

    baLabel: "Before / After",
    baTitle: "What changes each month with PROSKU",
    baBefore: "Before",
    baAfter: "With PROSKU",
    baRows: [
      {
        scene: "A notice arrives from Tokyo or your ward",
        before: "You start by translating it to find out what it is and when it is due.",
        after: "The key points, deadline and next steps reach you in English.",
      },
      {
        scene: "Before the inspection",
        before: "You are not sure what is missing, and worry until the last minute.",
        after: "You meet the day with documents and records already checked.",
      },
      {
        scene: "Monthly records",
        before: "They live in one person's head and one person's computer.",
        after: "They are easier to keep complete every month, in a form anyone can follow.",
      },
      {
        scene: "Parents ask about the fee subsidy",
        before: "Preparing certificates of service and invoices takes time, every time.",
        after: "The documents are ready, so you can answer with confidence.",
      },
      {
        scene: "Your admin staff member leaves",
        before: "Nobody knows the steps or where the files are, and work stalls.",
        after: "The steps and records stay in place, so handover is easier.",
      },
    ],
    baImageBeforeAlt: "A person working at a desk piled with paperwork",
    baImageAfterAlt: "A teacher reading a picture book with a child",

    visionLabel: "Imagine",
    visionTitle: "With paperwork off your mind,\nwhat kind of school would you build?",
    visionLead: "With someone you can trust on government admin, your time and energy go back to the work you came here to do.",
    vision: [
      {
        icon: "ri-lightbulb-flash-line",
        image: "/images/prosku-offer/vision-owner.webp",
        imageAlt: "A woman planning lessons on her laptop in a bright classroom",
        title: "An owner who shapes the teaching",
        desc: "Time for curriculum and educational vision no longer goes to checking documents.",
      },
      {
        icon: "ri-team-line",
        image: "/images/prosku-offer/vision-team.webp",
        imageAlt: "A smiling teacher drawing together with a child",
        title: "Teachers focused on children",
        desc: "Your teachers are not pulled into unfamiliar Japanese paperwork.",
      },
      {
        icon: "ri-parent-line",
        image: "/images/prosku-offer/vision-parent.webp",
        imagePos: "50% 8%",
        imageAlt: "A teacher and a parent talking with a smile, with a girl beside them",
        title: "A school parents trust",
        desc: "Questions about the certificate and the fee subsidy get calm, clear answers.",
      },
      {
        icon: "ri-rocket-2-line",
        image: "/images/prosku-offer/vision-space.webp",
        imagePos: "50% 70%",
        imageAlt: "A bright preschool room with daylight",
        title: "Room to plan what's next",
        desc: "A new class or another campus: you have time to think about the future.",
      },
    ],

    howLabel: "How It Works",
    howTitle: "A monthly report in English shows where things stand",
    reportTag: "SAMPLE",
    reportTitle: "Monthly Compliance Report",
    reportMeta: "Sample Preschool · November",
    reportItems: [
      { status: "done", text: "Fire and evacuation drill recorded for this month" },
      { status: "done", text: "Staff attendance records checked and up to date" },
      { status: "action", text: "Decision needed: date for the kitchen staff stool test" },
      { status: "next", text: "Next: prepare documents for the annual inspection" },
    ],
    reportCaption: "An example only. Actual items are set for each preschool.",
    calendarTitle: "A typical year (example for Tokyo)",
    calendar: [
      { when: "Every month", what: "Check and update records; report to you in English" },
      { when: "October 1 (base date)", what: "Prepare the annual operation report" },
      { when: "When the inspection notice arrives", what: "Check documents and records for the inspection" },
      { when: "After the inspection results", what: "If findings were issued, prepare the improvement report (as a rule, within 30 days)" },
    ],
    calendarSource:
      "Source: Tokyo Metropolitan Government, Bureau of Social Welfare (FY2026, Japanese). If your ward has its own child guidance center, please also check the ward's guidance.",

    servicesLabel: "What We Do",
    servicesTitle: "What you can hand over",
    services: [
      { icon: "ri-calendar-schedule-line", title: "Annual compliance calendar", desc: "We list every report, notification and inspection, and remind you before each deadline." },
      { icon: "ri-clipboard-line", title: "Inspection preparation", desc: "We check the documents and records you will be asked for, and list what to fix." },
      { icon: "ri-file-text-line", title: "Operation reports and notifications", desc: "We help you get ready by listing what is needed and checking each entry." },
      { icon: "ri-folder-chart-line", title: "Monthly record keeping", desc: "We help keep your staffing, care and health records up to date." },
      { icon: "ri-bill-line", title: "Certificates of service and invoices", desc: "We help prepare the certificates and invoices your preschool issues in its own name." },
      { icon: "ri-mail-check-line", title: "Reports to owners in English", desc: "We summarize progress and the decisions we need from you, in English." },
    ],
    strengths: [
      { icon: "ri-nurse-line", title: "A licensed nurse on our team", desc: "We also handle health records such as daily health checks, infectious illness and allergies." },
      { icon: "ri-building-2-line", title: "Hands-on preschool experience", desc: "Three years handling operations admin and on-site inspections at an English-language preschool in Tokyo." },
    ],

    offerLabel: "Special Offer",
    offerTitle: "10% off your first payment when you apply from this page",
    offerLead: "A thank-you for readers of our email.",
    plans: [
      {
        name: "Readiness Review",
        regular: "¥50,000",
        offer: "¥45,000",
        unit: "",
        note: "excl. tax · one-time",
        desc: "We review your documents, records and schedule, and summarize gaps and priorities.",
      },
      {
        name: "Standard",
        tag: "Hands-on prep",
        regular: "From ¥150,000 / month",
        offer: "From ¥135,000",
        unit: "(first month)",
        note: "excl. tax",
        desc: "For preschools that want inspections and notifications covered too.",
        features: ["On-site inspection prep", "Operation reports and notifications prep", "Support issuing service certificates and invoices", "Health records upkeep (licensed nurse)"],
        recommended: true,
      },
    ],
    offerTerms: [
      "Applies when you request a consultation through the form on this page by February 28, 2027, and then sign up.",
      "The discount applies to your first payment only (the Readiness Review fee, or the first month of Standard).",
      "Monthly fees are estimates. We quote after a consultation, based on enrollment, number of preschools and scope.",
    ],
    recommendedLabel: "Recommended",
    entryLabel: "Start here",

    flowLabel: "Getting Started",
    flowTitle: "How to get started",
    flow: [
      { icon: "ri-video-chat-line", title: "Free 30-min online consultation", desc: "Tell us where things stand and what worries you, in English or Japanese." },
      { icon: "ri-survey-line", title: "Readiness Review", desc: "We check your documents and records, and give you a list of gaps and priorities." },
      { icon: "ri-loop-right-line", title: "Standard plan begins", desc: "Ongoing support for records and deadlines, with reports in English." },
    ],

    faqLabel: "FAQ",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Is it OK if the owner doesn't speak Japanese?",
        a: "Yes. We consult and report in English, and summarize Japanese notices and documents for you in English.",
      },
      {
        q: "Will you submit documents for us?",
        a: "Your preschool submits documents to Tokyo or your ward. We help you prepare by listing what is needed and checking each entry.",
      },
      {
        q: "Can you promise a good inspection result?",
        a: "No one can promise a result. We help you check and prepare so your documents and records follow the guidance standards.",
      },
      {
        q: "Will we deal with Tokyo or with our ward?",
        a: "If your ward has its own child guidance center, the ward is your point of contact. We confirm which applies to your location.",
      },
    ],

    formLabel: "Free Consultation",
    formTitle: "Free 30-minute online consultation",
    formLead: "Tell us where things stand, and we will suggest where to start, in English or Japanese.",
    formSubmit: "Request a free consultation",
  },
};
