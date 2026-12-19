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
    eyebrow: "PROSKU / インターナショナルプリスクール向け\u200B行政事務サポート",
    heroTitle: "プリスクールの行政事務を\n英語でわかる形に",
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
    whyFigureLabel: "江東区にお住まいの場合の上限\u200B（国＋区）",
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
    pricingLabel: "Pricing",
    pricingTitle: "料金",
    plans: [
      { name: "準備診断", price: "50,000", unit: "円", note: "税別・1回", desc: "書類・記録・スケジュールを確認し、足りない点と優先順位をまとめます。" },
      {
        name: "スタンダード",
        tag: "毎月の書類と立入調査",
        price: "150,000",
        unit: "円〜 / 月",
        note: "税別・1キャンパス",
        desc: "毎月の書類の準備と、立入調査の書類の作成を行います。運営状況報告書は期限のお知らせまでです。",
        features: [
          "立入調査で見られる毎月の書類の準備とサポート",
          "訓練記録の修正と、足りない訓練の段取りの用意",
          "立入調査に必要な書類の作成と準備",
          "運営状況報告書の期限のお知らせ",
          "英語の月次レポート",
        ],
        recommended: true,
      },
      {
        name: "フルサポート",
        tag: "作成までお任せ",
        price: "250,000",
        unit: "円〜 / 月",
        note: "税別・1キャンパス",
        desc: "スタンダードに加えて、運営状況報告書・提供証明書・領収証の作成、突然届く行政の事務の作業を行います。",
        features: [
          "スタンダードの内容すべて",
          "運営状況報告書の作成",
          "保護者向け提供証明書・領収証の毎月の作成",
          "突然届く行政の事務（通知・照会など）",
          "ご相談の優先対応",
        ],
      },
    ],
    pricingNote: "月額は、1キャンパス・園児100名まで（0〜5歳）の目安です。提供証明書・領収証の作成には、毎月の利用日数と金額の一覧をご提供いただきます。それを超える規模や2キャンパス以上（250,000円〜）は、お見積もりします。",
    recommendedLabel: "おすすめ",
    planCompare: "スタンダードは毎月の書類と立入調査の準備までです。運営状況報告書・提供証明書・領収証の作成と、突然届く行政の事務は、フルサポートで行います。",
    entryLabel: "まずはここから",
    formLabel: "Free Consultation",
    formTitle: "無料30分\u200Bオンライン相談",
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
    heroTitle: "Your preschool's Japanese paperwork, made clear in English",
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
    pricingLabel: "Pricing",
    pricingTitle: "Pricing",
    plans: [
      { name: "Readiness Review", price: "¥50,000", unit: "", note: "excl. tax · one-time", desc: "We review your documents, records and schedule, and summarize gaps and priorities." },
      {
        name: "Standard",
        tag: "Monthly docs + inspections",
        price: "From ¥150,000",
        unit: "/ month",
        note: "excl. tax · per campus",
        desc: "Monthly documents and inspection documents prepared. For the annual operations report, deadline reminders only.",
        features: [
          "Monthly documents that inspections look at, prepared and supported",
          "Fixing drill records and planning missing drills",
          "Preparing the documents needed for inspection",
          "Annual operations report deadline reminders",
          "Monthly report in English",
        ],
        recommended: true,
      },
      {
        name: "Full Support",
        tag: "We prepare it all",
        price: "From ¥250,000",
        unit: "/ month",
        note: "excl. tax · per campus",
        desc: "Everything in Standard, plus the annual operations report, fee certificates and receipts, and unexpected government requests.",
        features: [
          "Everything in Standard",
          "Annual operations report prepared",
          "Monthly fee certificates and receipts for parents",
          "Unexpected government requests (notices, inquiries)",
          "Priority replies to your questions",
        ],
      },
    ],
    pricingNote: "Guide prices for 1 campus with up to 100 children (ages 0–5). Fee certificates need a monthly list of attendance days and amounts. Larger schools and 2+ campuses (from ¥250,000) are quoted separately.",
    recommendedLabel: "Recommended",
    planCompare: "Standard covers monthly documents and inspection prep. The annual operations report, fee certificates, receipts and unexpected government requests are handled in Full Support.",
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
