import { useState, type FormEvent, type ReactNode } from "react";
import { proskuCopy, type Lang } from "@/pages/prosku/content";
import { post, type LeadSource } from "@/pages/prosku/offer/leads";

const TOTAL = 6;
type Step = 1 | 2 | 3 | 4 | 5 | 6 | "done";
type ConsultLang = "ja" | "en" | "any";

const W = {
  ja: {
    of: (n: number) => `${n} / ${TOTAL}`,
    q1: "あなたの立場を教えてください",
    roles: ["オーナー・経営者", "園長・施設長", "事務・運営担当", "その他"],
    q2: "園児数はどのくらいですか",
    sizes: ["19人以下", "20〜39人", "40〜59人", "60人以上"],
    q3: "理想のスクール運営に近いものは",
    q3Lead: "当てはまるものをいくつでも選んでください",
    ideals: [
      "書類の心配をせず、子どもと先生に時間を使いたい",
      "立入調査に毎年落ち着いて臨みたい",
      "日本語が分からなくても、状況を英語で把握したい",
      "事務を1人に頼らず、誰でも引き継げる形にしたい",
      "保護者からの質問に自信をもって答えたい",
      "新しいクラスや拠点など、次の展開に集中したい",
    ],
    idealFree: "あなたにとって理想のスクール運営とは（任意）",
    idealFreePh: "例：先生たちが事務に追われず、保育に集中できている状態",
    q4: "面談の希望言語を選んでください",
    langs: { ja: "日本語", en: "英語", any: "どちらでもよい" } as Record<ConsultLang, string>,
    anyNote: "「どちらでもよい」を選んだ方は、日本語スタッフとの面談になります。",
    q5: "ご連絡先のメールアドレス",
    q5Lead: "面談の日程調整に使います",
    q6: "最後に、お名前と施設名を教えてください",
    name: "お名前",
    facility: "施設名",
    phone: "電話番号（任意）",
    message: "ご相談したいこと（任意）",
    messagePh: "現在の状況やご希望の日時など、分かる範囲でご記入ください",
    agreePrefix: "送信すると、",
    agreeSuffix: "に同意したものとみなします。",
    back: "戻る",
    next: "次へ",
    submit: "無料相談を申し込む",
    doneTitle: "お申し込みを受け付けました",
    doneSub: "1営業日以内に、日程調整のご連絡をいたします。",
    doneAny: "面談は日本語スタッフが担当します。",
    partialSubject: "【PROSKU LP】途中までの回答（メールアドレス取得）",
    finalSubject: "【PROSKU｜初回10%オフ】無料30分オンライン相談のお申し込み",
  },
  en: {
    of: (n: number) => `${n} of ${TOTAL}`,
    q1: "What is your role?",
    roles: ["Owner", "Director / Principal", "Admin / Operations", "Other"],
    q2: "How many children are enrolled?",
    sizes: ["Up to 19", "20–39", "40–59", "60 or more"],
    q3: "What does your ideal school operation look like?",
    q3Lead: "Choose as many as you like.",
    ideals: [
      "More time for children and teachers, less worry about paperwork",
      "Calm, well-prepared inspections every year",
      "A clear picture of where things stand, in English",
      "Admin that does not depend on one person and is easy to hand over",
      "Confident answers to parents' questions",
      "Room to focus on what is next, like new classes or locations",
    ],
    idealFree: "In your own words, what is your ideal school operation? (optional)",
    idealFreePh: "e.g. Teachers focus on children instead of paperwork",
    q4: "Which language would you like for the consultation?",
    langs: { ja: "Japanese", en: "English", any: "Either is fine" } as Record<ConsultLang, string>,
    anyNote: "If you choose “Either is fine”, the consultation will be with a Japanese-speaking staff member.",
    q5: "What is your email?",
    q5Lead: "We will use it to schedule your consultation.",
    q6: "Lastly, your name and school",
    name: "Your name",
    facility: "School name",
    phone: "Phone (optional)",
    message: "What would you like to discuss? (optional)",
    messagePh: "Your current situation, preferred dates, anything that helps.",
    agreePrefix: "By submitting, you agree to our ",
    agreeSuffix: ".",
    back: "Back",
    next: "Continue",
    submit: "Request a free consultation",
    doneTitle: "Thank you. We have received your request.",
    doneSub: "We will contact you within one business day to schedule a time.",
    doneAny: "Your consultation will be with a Japanese-speaking staff member.",
    partialSubject: "【PROSKU LP】途中までの回答（メールアドレス取得）",
    finalSubject: "【PROSKU｜初回10%オフ】無料30分オンライン相談のお申し込み",
  },
};

// Values sent to the notification email are always in Japanese so staff can read them.
const LANG_JA: Record<ConsultLang, string> = { ja: "日本語", en: "英語（英語スタッフの手配が必要）", any: "どちらでもよい（日本語スタッフで対応と案内済み）" };

const inputClass =
  "w-full h-12 px-4 rounded-xl border-2 border-[#E3E5F5] bg-white text-sm focus:outline-none focus:border-[#5A5FD6] focus:ring-4 focus:ring-[#5A5FD6]/15";

function OptionRow({ active, children, onClick, multi }: { active: boolean; children: ReactNode; onClick: () => void; multi?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`w-full flex items-center justify-between gap-4 text-left px-5 py-4 rounded-2xl border-2 text-sm md:text-base font-semibold transition cursor-pointer ${
        active ? "border-[#5A5FD6] bg-[#EEF0FF] text-[#1F2350]" : "border-[#E3E5F5] bg-white text-[#1F2350] hover:border-[#5A5FD6]/60 hover:bg-[#F7F8FF]"
      }`}
    >
      <span>{children}</span>
      {multi ? (
        <span className={`w-6 h-6 shrink-0 rounded-md border-2 flex items-center justify-center ${active ? "bg-[#5A5FD6] border-[#5A5FD6] text-white" : "border-[#C9CCEB]"}`}>
          {active && <i className="ri-check-line text-sm" />}
        </span>
      ) : (
        <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center ${active ? "bg-[#5A5FD6] text-white" : "text-[#5A5FD6]"}`}>
          <i className="ri-arrow-right-line" />
        </span>
      )}
    </button>
  );
}

interface Props {
  lang: Lang;
  onOpenLegal: (d: "terms" | "privacy") => void;
  /** "lp" = sales-email LP (10% off), "site" = official /prosku page (no discount) */
  source?: LeadSource;
}

const SITE_SUBJECT = {
  partial: "【PROSKU】途中までの回答（メールアドレス取得）",
  final: "【PROSKU】無料30分オンライン相談のお申し込み",
};

export default function ConsultWizard({ lang, onOpenLegal, source = "lp" }: Props) {
  const c = W[lang];
  const f = proskuCopy[lang].form;
  const isEn = lang === "en";
  const [step, setStep] = useState<Step>(1);
  const [role, setRole] = useState("");
  const [size, setSize] = useState("");
  const [ideals, setIdeals] = useState<string[]>([]);
  const [idealFree, setIdealFree] = useState("");
  const [consultLang, setConsultLang] = useState<ConsultLang | "">("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const answers = () => ({
    email: email.trim(),
    replyto: email.trim(),
    page_language: isEn ? "English" : "日本語",
    role: role || "（未回答）",
    children: size || "（未回答）",
    ideal: ideals.length ? ideals.join(" / ") : "（未回答）",
    ideal_free: idealFree.trim() || "（未回答）",
    consult_language: consultLang ? LANG_JA[consultLang] : "（未回答）",
  });

  const send = async (payload: Record<string, string>, next: Step) => {
    setBusy(true);
    setError("");
    try {
      await post(payload, source);
      setStep(next);
    } catch (err) {
      setError(`${f.errorGeneric} (${(err as Error)?.message || "network"})`);
    } finally {
      setBusy(false);
    }
  };

  const pick = (setter: (v: string) => void, value: string, next: Step) => {
    setter(value);
    window.setTimeout(() => setStep(next), 180);
  };

  const onEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if ((new FormData(e.currentTarget).get("contact_alt") || "").toString().trim()) return;
    send({ subject: source === "site" ? SITE_SUBJECT.partial : c.partialSubject, step: "メールアドレスまで回答（お申し込み前）", ...answers() }, 6);
  };

  const onFinal = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const extra: Record<string, string> = {};
    new FormData(e.currentTarget).forEach((v, k) => {
      if (v.toString().trim()) extra[k] = v.toString();
    });
    send({ subject: source === "site" ? SITE_SUBJECT.final : c.finalSubject, step: "無料相談のお申し込み（全項目回答）", ...answers(), ...extra }, "done");
  };

  const n = step === "done" ? TOTAL : step;
  const back = (to: Step) => (
    <button type="button" onClick={() => setStep(to)} className="mt-6 mx-auto flex items-center gap-1 text-sm font-semibold text-[#4A4FC4] hover:underline cursor-pointer">
      <i className="ri-arrow-left-s-line" />
      {c.back}
    </button>
  );
  const btn = "h-14 w-full rounded-full font-bold text-sm md:text-base transition cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 px-8";
  const primary = busy
    ? `${btn} bg-[#FFB3AB] text-white cursor-not-allowed`
    : `${btn} bg-[#FF6F61] hover:bg-[#FF5A4A] text-white shadow-[0_12px_28px_-10px_rgba(255,111,97,0.9)]`;
  const disabledBtn = `${btn} bg-[#E3E5F5] text-[#1F2350]/40 cursor-not-allowed`;
  const title = (text: string, lead?: string) => (
    <div className="text-center">
      <h3 className="text-xl md:text-2xl font-extrabold leading-snug">{text}</h3>
      {lead && <p className="mt-2 text-sm text-[#1F2350]/65">{lead}</p>}
    </div>
  );

  return (
    <div id="prosku-offer-form" className="rounded-[32px] bg-white p-6 md:p-10 shadow-[0_30px_70px_-30px_rgba(61,65,168,0.45)]">
      {step !== "done" && (
        <div className="mb-7 flex flex-col items-center">
          <div className="flex gap-1.5" aria-hidden="true">
            {Array.from({ length: TOTAL }, (_, i) => (
              <span key={i} className={`h-1.5 w-8 md:w-10 rounded-full transition-colors ${i < n ? "bg-[#5A5FD6]" : "bg-[#E3E5F5]"}`} />
            ))}
          </div>
          <div className="mt-2 text-xs text-[#1F2350]/55">{c.of(n)}</div>
        </div>
      )}

      {step === 1 && (
        <div key="s1" className="ubi-fade-up">
          {title(c.q1)}
          <div className="mt-6 space-y-3">
            {c.roles.map((r) => (
              <OptionRow key={r} active={role === r} onClick={() => pick(setRole, r, 2)}>{r}</OptionRow>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div key="s2" className="ubi-fade-up">
          {title(c.q2)}
          <div className="mt-6 space-y-3">
            {c.sizes.map((s) => (
              <OptionRow key={s} active={size === s} onClick={() => pick(setSize, s, 3)}>{s}</OptionRow>
            ))}
          </div>
          {back(1)}
        </div>
      )}

      {step === 3 && (
        <div key="s3" className="ubi-fade-up">
          {title(c.q3, c.q3Lead)}
          <div className="mt-6 space-y-2.5">
            {c.ideals.map((o) => (
              <OptionRow
                key={o}
                multi
                active={ideals.includes(o)}
                onClick={() => setIdeals(ideals.includes(o) ? ideals.filter((x) => x !== o) : [...ideals, o])}
              >
                {o}
              </OptionRow>
            ))}
          </div>
          <label className="block mt-5">
            <span className="block text-xs font-bold mb-2">{c.idealFree}</span>
            <textarea
              value={idealFree}
              onChange={(e) => setIdealFree(e.target.value)}
              maxLength={500}
              rows={2}
              placeholder={c.idealFreePh}
              className="w-full px-4 py-3 rounded-xl border-2 border-[#E3E5F5] bg-white text-sm focus:outline-none focus:border-[#5A5FD6] focus:ring-4 focus:ring-[#5A5FD6]/15 resize-none"
            />
          </label>
          <button type="button" onClick={() => setStep(4)} className={`mt-5 ${primary}`}>
            {c.next}
            <i className="ri-arrow-right-line" />
          </button>
          {back(2)}
        </div>
      )}

      {step === 4 && (
        <div key="s4" className="ubi-fade-up">
          {title(c.q4)}
          <div className="mt-6 space-y-3">
            {(["ja", "en", "any"] as ConsultLang[]).map((l) => (
              <OptionRow key={l} active={consultLang === l} onClick={() => pick((v) => setConsultLang(v as ConsultLang), l, 5)}>
                {c.langs[l]}
              </OptionRow>
            ))}
          </div>
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#FFF2DE] px-4 py-3 text-xs md:text-sm text-[#1F2350]/80 leading-relaxed">
            <i className="ri-information-line text-[#C98A00] text-base mt-px" />
            {c.anyNote}
          </p>
          {back(3)}
        </div>
      )}

      {step === 5 && (
        <form key="s5" onSubmit={onEmail} className="ubi-fade-up">
          <input type="text" name="contact_alt" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly className="contact-alt-field" />
          {title(c.q5, c.q5Lead)}
          <label className="block mt-6">
            <span className="sr-only">{f.email}</span>
            <input
              type="email"
              required
              maxLength={120}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
          <button type="submit" disabled={busy || !consultLang} className={`mt-5 ${consultLang ? primary : disabledBtn}`}>
            {busy ? <i className="ri-loader-4-line animate-spin" /> : null}
            {busy ? f.sending : c.next}
            {!busy && <i className="ri-arrow-right-line" />}
          </button>
          <p className="mt-4 text-center text-[11px] text-[#1F2350]/60 leading-relaxed">
            {c.agreePrefix}
            <button type="button" onClick={() => onOpenLegal("terms")} className="text-[#4A4FC4] underline cursor-pointer">{f.terms}</button>
            {f.and}
            <button type="button" onClick={() => onOpenLegal("privacy")} className="text-[#4A4FC4] underline cursor-pointer">{f.privacy}</button>
            {c.agreeSuffix}
          </p>
          {back(4)}
        </form>
      )}

      {step === 6 && (
        <form key="s6" onSubmit={onFinal} className="ubi-fade-up">
          {title(c.q6)}
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-bold mb-2">
                {c.name} <span className="text-[#FF6F61]">*</span>
              </span>
              <input type="text" name="name" required maxLength={100} className={inputClass} autoComplete="name" />
            </label>
            <label className="block">
              <span className="block text-xs font-bold mb-2">
                {c.facility} <span className="text-[#FF6F61]">*</span>
              </span>
              <input type="text" name="facility" required maxLength={120} className={inputClass} autoComplete="organization" />
            </label>
            <label className="block sm:col-span-2">
              <span className="block text-xs font-bold mb-2">{c.phone}</span>
              <input type="tel" name="phone" maxLength={30} className={inputClass} autoComplete="tel" />
            </label>
            <label className="block sm:col-span-2">
              <span className="block text-xs font-bold mb-2">{c.message}</span>
              <textarea
                name="message"
                maxLength={1000}
                rows={3}
                placeholder={c.messagePh}
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E3E5F5] bg-white text-sm focus:outline-none focus:border-[#5A5FD6] focus:ring-4 focus:ring-[#5A5FD6]/15 resize-none"
              />
            </label>
          </div>
          <button type="submit" disabled={busy} className={`mt-6 ${primary}`}>
            {busy ? <i className="ri-loader-4-line animate-spin" /> : <i className="ri-send-plane-2-line" />}
            {busy ? f.sending : c.submit}
          </button>
          {back(5)}
        </form>
      )}

      {step === "done" && (
        <div className="py-10 text-center ubi-fade-up">
          <span className="mx-auto w-16 h-16 rounded-full bg-[#E4F7EE] text-[#12897C] flex items-center justify-center">
            <i className="ri-check-double-line text-3xl" />
          </span>
          <h3 className="mt-5 text-xl md:text-2xl font-extrabold">{c.doneTitle}</h3>
          <p className="mt-2 text-sm text-[#1F2350]/70">{c.doneSub}</p>
          {consultLang === "any" && <p className="mt-2 text-sm font-semibold text-[#1F2350]">{c.doneAny}</p>}
        </div>
      )}

      {error && (
        <div className="mt-5 p-4 rounded-2xl bg-[#FFEDEB] flex items-start gap-3">
          <i className="ri-error-warning-line text-xl text-[#E85547] mt-0.5" />
          <div className="text-sm">
            <div className="font-bold">{f.errorTitle}</div>
            <div className="text-[#1F2350]/70 text-xs mt-1">{error}</div>
          </div>
        </div>
      )}
    </div>
  );
}
