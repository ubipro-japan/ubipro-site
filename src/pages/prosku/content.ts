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
  whyFigureValue: string;
  whyFigureUnit: string;
  whyFigureNote: string;
  whyFigureBreakdown: string;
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
  }[];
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
    heroTitle: "日本の行政事務を、\n英語でわかる形に。",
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
    whyFigureLabel: "中央区の例：3〜5歳児クラス（全世帯）",
    whyFigureValue: "77,000",
    whyFigureUnit: "円 / 月",
    whyFigureNote: "国の給付と区の補助の合計（上限）",
    whyFigureBreakdown: "施設等利用給付 40,300円 ＋ 中央区認可外保育施設保育料補助 36,700円",
    whyFootnote:
      "出典：中央区「認可外保育施設等における幼児教育・保育の無償化について」。対象・金額は自治体や年度によって異なります。",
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
      { name: "年間運営事務", price: "150,000", unit: "円〜 / 月", note: "税別・規模により見積もり", desc: "行政スケジュール管理から毎月の記録、英語での報告まで継続して支援します。" },
    ],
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
    whyFigureLabel: "Example: Chuo City, ages 3–5 classes (all households)",
    whyFigureValue: "¥77,000",
    whyFigureUnit: "/ month",
    whyFigureNote: "Combined national benefit and ward subsidy (maximum)",
    whyFigureBreakdown: "National benefit ¥40,300 + Chuo City preschool fee subsidy ¥36,700",
    whyFootnote:
      "Source: Chuo City, 「認可外保育施設等における幼児教育・保育の無償化について」 (Japanese). Eligibility and amounts vary by municipality and fiscal year.",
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
      { name: "Annual Compliance Admin", price: "From ¥150,000", unit: "/ month", note: "excl. tax · quoted based on preschool size", desc: "Ongoing support, from the compliance calendar to monthly records and English reports." },
    ],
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
