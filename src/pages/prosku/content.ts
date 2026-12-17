// PROSKU dedicated landing page copy (Japanese / English).
// Do not add personal names, real facility names, or wording that implies
// licensed filing services or guaranteed outcomes.

export type Lang = "ja" | "en";

interface Item {
  icon: string;
  title: string;
  desc: string;
}

export interface ProskuCopy {
  breadcrumb: string;
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  ctaConsult: string;
  ctaPricing: string;
  painsLabel: string;
  painsTitle: string;
  pains: Item[];
  whyLabel: string;
  whyTitle: string;
  whyBody: string[];
  whyFigureLabel: string;
  whyFigures: { age: string; value: string }[];
  whyFigureUnit: string;
  whyFootnote: string;
  servicesLabel: string;
  servicesTitle: string;
  services: Item[];
  strengthsLabel: string;
  strengthsTitle: string;
  strengths: Item[];
  pricingLabel: string;
  pricingTitle: string;
  plans: {
    name: string;
    price: string;
    unit: string;
    note: string;
    desc: string;
    tag?: string;
    features?: string[];
    recommended?: boolean;
  }[];
  pricingNote: string;
  recommendedLabel: string;
  planCompare: string;
  entryLabel: string;
  formLabel: string;
  formTitle: string;
  formLead: string;
  form: {
    name: string;
    facility: string;
    email: string;
    phone: string;
    language: string;
    languageJa: string;
    languageEn: string;
    topics: string;
    topicOptions: string[];
    message: string;
    messagePlaceholder: string;
    agreePrefix: string;
    terms: string;
    and: string;
    privacy: string;
    agreeSuffix: string;
    submit: string;
    sending: string;
    success: string;
    successSub: string;
    errorTitle: string;
    errorGeneric: string;
    errorNetwork: string;
    required: string;
  };
}

export const proskuCopy: Record<Lang, ProskuCopy> = {
  ja: {
    breadcrumb: "PROSKU",
    eyebrow: "PROSKU / インターナショナルプリスクール向け行政事務サポート",
    heroTitle: "日本の行政事務を\n英語でわかる形に",
    heroLead: "立入調査・届出・毎月の記録を整え、進み具合を英語でご報告します。",
    ctaConsult: "無料30分オンライン相談",
    ctaPricing: "料金を見る",
    painsLabel: "Common Concerns",
    painsTitle: "こんなお悩みはありませんか",
    pains: [
      { icon: "ri-search-eye-line", title: "立入調査の準備が不安", desc: "何を・いつまでに・どの形で揃えればよいか分からない。" },
      { icon: "ri-award-line", title: "証明書を維持できるか心配", desc: "来年度以降も証明書を受け続けられるか自信がない。" },
      { icon: "ri-translate", title: "都や区の通知が日本語で読みにくい", desc: "日本語だけの通知で、内容や締切を見落としていないか不安。" },
      { icon: "ri-user-unfollow-line", title: "事務担当が辞めた", desc: "日本語の事務を任せていた人が辞め、手順も書類も分からない。" },
    ],
    whyLabel: "Why It Matters",
    whyTitle: "証明書は、保護者の保育料無償化に直結します",
    whyBody: [
      "令和6年10月から、認可外保育施設の保育料が無償化の対象となるには「認可外保育施設指導監督基準を満たす旨の証明書」が必要です。",
      "証明書がない施設に通う家庭は、原則として無償化を受けられません。",
    ],
    whyFigureLabel: "江東区にお住まいの場合の上限（国＋区）",
    whyFigures: [
      { age: "3〜5歳", value: "77,000" },
      { age: "0〜2歳", value: "80,000" },
    ],
    whyFigureUnit: "円（月額）",
    whyFootnote: "出典：江東区「令和8年10月からの負担軽減」",
    servicesLabel: "What We Do",
    servicesTitle: "お任せいただけること",
    services: [
      { icon: "ri-calendar-schedule-line", title: "年間の行政スケジュール管理", desc: "報告・届出・調査の予定を一覧にし、期限前にお知らせします。" },
      { icon: "ri-clipboard-line", title: "立入調査の準備", desc: "必要な書類と記録を点検し、不足と直し方を整理します。" },
      { icon: "ri-file-text-line", title: "運営状況報告・届出の準備", desc: "必要書類の洗い出しと記入内容の確認で、準備を支援します。" },
      { icon: "ri-folder-chart-line", title: "毎月の記録の整備", desc: "職員配置・保育・保健の記録が揃った状態を保ちます。" },
      { icon: "ri-bill-line", title: "保護者向け提供証明書・請求書の発行", desc: "施設名義で発行する提供証明書と請求書の作成事務を支援します。" },
      { icon: "ri-mail-check-line", title: "オーナーへの英語での報告", desc: "進み具合と、判断していただきたい点を英語でまとめます。" },
    ],
    strengthsLabel: "Our Strengths",
    strengthsTitle: "担当者の強み",
    strengths: [
      { icon: "ri-nurse-line", title: "看護師資格をもつスタッフが担当", desc: "健康観察・感染症・アレルギーなど、保健まわりの記録にも対応します。" },
      { icon: "ri-building-2-line", title: "英語系認可外保育施設での実務経験", desc: "都内の英語系認可外保育施設で3年間、運営事務と立入調査対応を担当しました。" },
    ],
    pricingLabel: "Pricing",
    pricingTitle: "料金",
    plans: [
      { name: "準備診断", price: "50,000", unit: "円", note: "税別・1回", desc: "書類・記録・スケジュールを確認し、足りない点と優先順位をまとめます。" },
      {
        name: "ライト",
        tag: "見守り型",
        price: "65,000",
        unit: "円〜 / 月",
        note: "税別",
        desc: "まずは期限と記録の管理から任せたい園に。",
        features: ["年間の行政スケジュール管理", "毎月の記録の点検", "英語での月次報告"],
      },
      {
        name: "スタンダード",
        tag: "準備まで伴走型",
        price: "150,000",
        unit: "円〜 / 月",
        note: "税別",
        desc: "立入調査や届出まで、行政事務をまとめて任せたい園に。",
        features: ["ライトの内容すべて", "立入調査の準備", "運営状況報告・届出の準備", "提供証明書・請求書の発行支援", "保健記録の整備（看護師資格をもつスタッフ）"],
        recommended: true,
      },
      {
        name: "フルサポート",
        tag: "複数園・法人向け",
        price: "250,000",
        unit: "円〜 / 月",
        note: "税別",
        desc: "複数園や法人全体の行政事務を任せたい方に。",
        features: ["スタンダードの内容すべて", "複数園への対応", "月1回の運営会議への同席", "担当者2名体制"],
      },
    ],
    pricingNote: "月額は目安です。園児数・園数とお任せいただく範囲により、ご相談のうえお見積もりします。",
    recommendedLabel: "おすすめ",
    planCompare: "ライトは期限のお知らせ・記録の点検・英語での報告までです。立入調査や届出の準備を一緒に進めるのは、スタンダードからです。",
    entryLabel: "まずはここから",
    formLabel: "Free Consultation",
    formTitle: "無料30分オンライン相談",
    formLead: "現状をうかがい、何から始めるとよいかを日本語・英語でご提案します。",
    form: {
      name: "お名前",
      facility: "施設名・会社名",
      email: "メールアドレス",
      phone: "電話番号",
      language: "相談の希望言語",
      languageJa: "日本語",
      languageEn: "英語",
      topics: "ご相談したいこと（複数選択可）",
      topicOptions: ["立入調査の準備", "証明書の維持", "運営状況報告・届出", "毎月の記録", "提供証明書・請求書", "その他"],
      message: "ご相談内容",
      messagePlaceholder: "現在の状況やご希望の相談日時など、分かる範囲でご記入ください。（1000文字以内）",
      agreePrefix: "",
      terms: "利用規約",
      and: "および",
      privacy: "プライバシーポリシー",
      agreeSuffix: "に同意します。",
      submit: "相談を申し込む",
      sending: "送信中...",
      success: "お申し込みを受け付けました。",
      successSub: "1営業日以内に、日程調整のご連絡をいたします。",
      errorTitle: "送信できませんでした",
      errorGeneric: "送信に失敗しました。時間をおいて再度お試しください。",
      errorNetwork: "送信中にエラーが発生しました。ネットワーク接続をご確認のうえ、再度お試しください。",
      required: "必須",
    },
  },
  en: {
    breadcrumb: "PROSKU",
    eyebrow: "PROSKU / Japanese Compliance Admin for International Preschools",
    heroTitle: "Japanese government paperwork, made clear in English.",
    heroLead: "We help with inspections, notifications and monthly records, and report to you in English.",
    ctaConsult: "Free 30-min online consultation",
    ctaPricing: "See pricing",
    painsLabel: "Common Concerns",
    painsTitle: "Does this sound familiar?",
    pains: [
      { icon: "ri-search-eye-line", title: "Worried about the on-site inspection", desc: "You are not sure what to prepare, by when, or in what format." },
      { icon: "ri-award-line", title: "Unsure you can keep your certificate", desc: "You are not confident you will keep receiving the certificate next year." },
      { icon: "ri-translate", title: "Notices from Tokyo and your ward are hard to read", desc: "Notices arrive only in Japanese, and deadlines are easy to miss." },
      { icon: "ri-user-unfollow-line", title: "Your admin staff member left", desc: "The person who handled the Japanese paperwork left, and the know-how left too." },
    ],
    whyLabel: "Why It Matters",
    whyTitle: "The certificate determines whether parents can receive the childcare fee subsidy",
    whyBody: [
      "Since October 2024, families at a Ninkagai (non-accredited) childcare facility can receive Japan's childcare fee subsidy only if the preschool holds a certificate showing it meets the national guidance and supervision standards.",
      "Without the certificate, families generally cannot receive the subsidy.",
    ],
    whyFigureLabel: "Cap for Koto City residents (national + city)",
    whyFigures: [
      { age: "Ages 3–5", value: "¥77,000" },
      { age: "Ages 0–2", value: "¥80,000" },
    ],
    whyFigureUnit: "/ month",
    whyFootnote: "Source: Koto City, 「令和8年10月からの負担軽減」 (Japanese)",
    servicesLabel: "What We Do",
    servicesTitle: "What you can hand over",
    services: [
      { icon: "ri-calendar-schedule-line", title: "Annual compliance calendar", desc: "We list every report, notification and inspection, and remind you before each deadline." },
      { icon: "ri-clipboard-line", title: "Inspection preparation", desc: "We check the documents and records you will be asked for, and list what to fix." },
      { icon: "ri-file-text-line", title: "Annual operation reports and notifications", desc: "We help you get ready by listing what is needed and checking each entry." },
      { icon: "ri-folder-chart-line", title: "Monthly record keeping", desc: "We keep your staffing, care and health records complete." },
      { icon: "ri-bill-line", title: "Certificates of service and invoices for parents", desc: "We help prepare the certificates and invoices your preschool issues in its own name." },
      { icon: "ri-mail-check-line", title: "Reports to owners in English", desc: "We summarize progress and the decisions we need from you, in English." },
    ],
    strengthsLabel: "Our Strengths",
    strengthsTitle: "Who handles your work",
    strengths: [
      { icon: "ri-nurse-line", title: "A licensed nurse on our team", desc: "We also handle health records such as daily health checks, infectious illness and allergies." },
      { icon: "ri-building-2-line", title: "Hands-on experience at an English-language preschool", desc: "Three years handling operations admin and on-site inspections at an English-language preschool in Tokyo." },
    ],
    pricingLabel: "Pricing",
    pricingTitle: "Pricing",
    plans: [
      { name: "Readiness Review", price: "¥50,000", unit: "", note: "excl. tax · one-time", desc: "We review your documents, records and schedule, and summarize gaps and priorities." },
      {
        name: "Light",
        tag: "Monitoring",
        price: "From ¥65,000",
        unit: "/ month",
        note: "excl. tax",
        desc: "For preschools that want deadlines and records handled first.",
        features: ["Annual compliance calendar", "Monthly record checks", "Monthly report in English"],
      },
      {
        name: "Standard",
        tag: "Hands-on prep",
        price: "From ¥150,000",
        unit: "/ month",
        note: "excl. tax",
        desc: "For preschools that want inspections and notifications covered too.",
        features: ["Everything in Light", "On-site inspection prep", "Operation reports and notifications prep", "Support issuing service certificates and invoices", "Health records upkeep (licensed nurse)"],
        recommended: true,
      },
      {
        name: "Full Support",
        tag: "Multi-site groups",
        price: "From ¥250,000",
        unit: "/ month",
        note: "excl. tax",
        desc: "For groups that want admin covered across several preschools.",
        features: ["Everything in Standard", "Support across multiple preschools", "Monthly operations meeting", "Two dedicated staff members"],
      },
    ],
    pricingNote: "Monthly fees are estimates. We quote after a consultation, based on enrollment, number of preschools and scope.",
    recommendedLabel: "Recommended",
    planCompare: "Light covers deadline alerts, record checks and English reports. Hands-on prep for inspections and notifications starts with Standard.",
    entryLabel: "Start here",
    formLabel: "Free Consultation",
    formTitle: "Free 30-minute online consultation",
    formLead: "Tell us where you are, and we will suggest where to start, in English or Japanese.",
    form: {
      name: "Name",
      facility: "Preschool / company name",
      email: "Email",
      phone: "Phone",
      language: "Preferred language",
      languageJa: "Japanese",
      languageEn: "English",
      topics: "What would you like to discuss? (select all that apply)",
      topicOptions: [
        "Inspection preparation",
        "Keeping the certificate",
        "Operation reports / notifications",
        "Monthly records",
        "Certificates of service / invoices",
        "Other",
      ],
      message: "Message",
      messagePlaceholder: "Tell us about your situation and preferred dates for the call. (up to 1000 characters)",
      agreePrefix: "I agree to the ",
      terms: "Terms of Service",
      and: " and ",
      privacy: "Privacy Policy",
      agreeSuffix: ".",
      submit: "Request a consultation",
      sending: "Sending...",
      success: "Your request has been received.",
      successSub: "We will contact you within one business day to schedule the call.",
      errorTitle: "Could not send",
      errorGeneric: "Sending failed. Please try again later.",
      errorNetwork: "An error occurred while sending. Please check your connection and try again.",
      required: "Required",
    },
  },
};
