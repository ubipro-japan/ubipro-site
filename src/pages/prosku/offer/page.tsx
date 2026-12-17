import { useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { type Lang } from "@/pages/prosku/content";
import { offerCopy } from "@/pages/prosku/offer/content";
import { CountUp, Reveal } from "@/pages/prosku/offer/motion";
import ConsultWizard from "@/pages/prosku/offer/ConsultWizard";
import TermsPage from "@/pages/legal/Terms";
import PrivacyPage from "@/pages/legal/Privacy";
import { useInView } from "@/pages/prosku/offer/useInView";

const IMG = "/images/prosku-offer";

// LP-only palette: bright and friendly, used only on this page.
// indigo #5A5FD6 / deep #3D41A8 / coral #FF6F61 / sun #FFC845 / teal #17A99A / ink #1F2350
// tints: lavender #EEF0FF / mint #E4F7EE / peach #FFF2DE / pink #FFEDF4 / sky #E6F3FF
const ACCENTS = [
  { bg: "bg-[#FFEDEB]", fg: "text-[#E85547]", bar: "bg-[#FF6F61]" },
  { bg: "bg-[#E4F7EE]", fg: "text-[#12897C]", bar: "bg-[#17A99A]" },
  { bg: "bg-[#EEF0FF]", fg: "text-[#4A4FC4]", bar: "bg-[#5A5FD6]" },
  { bg: "bg-[#FFF2DE]", fg: "text-[#C98A00]", bar: "bg-[#FFC845]" },
  { bg: "bg-[#FFEDF4]", fg: "text-[#D1477F]", bar: "bg-[#F0679F]" },
  { bg: "bg-[#E6F3FF]", fg: "text-[#2B7FC9]", bar: "bg-[#4AA3F0]" },
];


const H2 = "font-sans font-bold text-[26px] md:text-4xl leading-tight tracking-tight";

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.15em] uppercase ${
        light ? "bg-white/15 text-white" : "bg-[#EEF0FF] text-[#4A4FC4]"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${light ? "bg-[#FFC845]" : "bg-[#FF6F61]"}`} />
      {children}
    </span>
  );
}

/** Small floating shapes used as decoration on coloured sections. */
function Confetti({ variant = 0 }: { variant?: number }) {
  const sets = [
    [
      "hidden min-[1400px]:block top-[14%] left-[6%] w-4 h-4 rounded-full bg-[#FFC845]",
      "hidden min-[1400px]:block top-[70%] left-[3%] w-6 h-6 rounded-md rotate-12 bg-[#FF6F61]",
      "top-[22%] right-[48%] w-3 h-3 rounded-full bg-[#7BE0D3]",
      "bottom-[12%] right-[44%] w-5 h-5 rounded-md -rotate-12 bg-[#FFC845]/80",
      "top-[8%] right-[8%] w-3.5 h-3.5 rounded-full bg-white/70",
    ],
    [
      "top-[10%] right-[6%] w-5 h-5 rounded-full bg-[#FFC845]",
      "bottom-[14%] left-[5%] w-6 h-6 rounded-md rotate-45 bg-[#FF6F61]/80",
      "top-[40%] left-[2%] w-3 h-3 rounded-full bg-[#7BE0D3]",
      "bottom-[8%] right-[12%] w-4 h-4 rounded-md rotate-12 bg-white/60",
    ],
  ][variant];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {sets.map((c, i) => (
        <span key={c} className={`absolute ${c} lp-float`} style={{ animationDelay: `${i * 0.8}s` }} />
      ))}
    </div>
  );
}

function Wave({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`absolute left-0 w-full h-10 md:h-16 ${flip ? "top-0 rotate-180" : "bottom-0"}`}
    >
      <path d="M0,48 C240,88 480,8 720,36 C960,64 1200,92 1440,40 L1440,80 L0,80 Z" fill={fill} />
    </svg>
  );
}

/** Heading text with one phrase underlined by a hand-drawn yellow stroke. */
function MarkedTitle({ text, mark }: { text: string; mark: string }) {
  const i = text.indexOf(mark);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="relative inline-block whitespace-nowrap">
        <span className="relative z-10">{mark}</span>
        <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute left-0 -bottom-1 md:-bottom-2 w-full h-3 md:h-4">
          <path d="M3,14 C60,4 140,4 297,10" fill="none" stroke="#FFC845" strokeWidth="6" strokeLinecap="round" className="lp-draw" />
        </svg>
      </span>
      {text.slice(i + mark.length)}
    </>
  );
}

function LangToggle({ lang, onChange, solid }: { lang: Lang; onChange: (l: Lang) => void; solid: boolean }) {
  return (
    <div className={`inline-flex rounded-full p-1 ${solid ? "bg-[#EEF0FF]" : "bg-white/15"}`} role="group" aria-label="Language">
      {(["ja", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          aria-pressed={lang === l}
          className={`px-3 sm:px-4 h-8 rounded-full text-xs font-bold transition cursor-pointer ${
            lang === l
              ? solid
                ? "bg-[#5A5FD6] text-white"
                : "bg-white text-[#3D41A8]"
              : solid
                ? "text-[#4A4FC4]/70 hover:text-[#4A4FC4]"
                : "text-white/80 hover:text-white"
          }`}
        >
          {l === "ja" ? "日本語" : "English"}
        </button>
      ))}
    </div>
  );
}

/** LP-only header: logo, language toggle and one call to action. No links away from the page. */
function LpHeader({ lang, onLang, cta }: { lang: Lang; onLang: (l: Lang) => void; cta: string }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-[0_4px_24px_-12px_rgba(31,35,80,0.25)]" : "bg-transparent"}`}>
      <div className="max-w-[1300px] mx-auto px-5 md:px-10 h-[68px] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl overflow-hidden bg-white flex items-center justify-center shadow-sm">
            <img src="/images/logo.webp" alt="UbiPro" className="w-8 h-8 object-contain" />
          </div>
          <div className="leading-tight">
            <div className={`font-sans text-base font-extrabold tracking-wide ${scrolled ? "text-[#1F2350]" : "text-white"}`}>PROSKU</div>
            <div className={`text-[10px] font-semibold tracking-wider ${scrolled ? "text-[#5A5FD6]" : "text-white/75"}`}>by UbiPro</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <LangToggle lang={lang} onChange={onLang} solid={scrolled} />
          <a
            href="#consult"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#FF6F61] hover:bg-[#FF5A4A] text-white text-xs md:text-sm font-bold transition cursor-pointer whitespace-nowrap shadow-[0_6px_18px_-6px_rgba(255,111,97,0.7)]"
          >
            {cta}
            <i className="ri-arrow-right-line" />
          </a>
        </div>
      </div>
    </header>
  );
}

type LegalDoc = "terms" | "privacy";

const LEGAL_TITLES: Record<LegalDoc, { ja: string; en: string }> = {
  terms: { ja: "利用規約", en: "Terms of Service" },
  privacy: { ja: "プライバシーポリシー", en: "Privacy Policy" },
};

function LegalModal({ doc, isEn, onClose }: { doc: LegalDoc; isEn: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  const title = isEn ? LEGAL_TITLES[doc].en : LEGAL_TITLES[doc].ja;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-8" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-[#1F2350]/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-[960px] max-h-full flex flex-col rounded-3xl bg-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-4 border-b border-[#EEF0FF] bg-[#F7F8FF]">
          <h2 className="text-base md:text-lg font-bold text-[#1F2350]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white hover:bg-[#EEF0FF] text-[#1F2350] flex items-center justify-center transition cursor-pointer shadow-sm"
            aria-label={isEn ? "Close" : "閉じる"}
          >
            <i className="ri-close-line text-xl" />
          </button>
        </div>
        <div className="overflow-y-auto">
          {isEn && (
            <p className="px-6 md:px-10 pt-6 text-xs text-[#1F2350]/60">This document is available in Japanese only.</p>
          )}
          {doc === "terms" && <TermsPage embedded />}
          {doc === "privacy" && <PrivacyPage embedded />}
        </div>
      </div>
    </div>
  );
}

function LpFooter({ isEn, onOpenLegal }: { isEn: boolean; onOpenLegal: (d: LegalDoc) => void }) {
  return (
    <footer className="bg-[#1F2350] py-10">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-white/60">
        <div>© 2026 UbiPro Inc. (Tokyo Consulting Group)</div>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          <button type="button" onClick={() => onOpenLegal("terms")} className="hover:text-[#FFC845] transition cursor-pointer">{isEn ? "Terms of Service" : "利用規約"}</button>
          <button type="button" onClick={() => onOpenLegal("privacy")} className="hover:text-[#FFC845] transition cursor-pointer">{isEn ? "Privacy Policy" : "プライバシーポリシー"}</button>
        </div>
      </div>
    </footer>
  );
}

const statusStyle = {
  done: { icon: "ri-checkbox-circle-fill", color: "text-[#17A99A]" },
  action: { icon: "ri-error-warning-fill", color: "text-[#FF6F61]" },
  next: { icon: "ri-arrow-right-circle-fill", color: "text-[#5A5FD6]" },
} as const;

/** Sample report whose lines appear one by one, like a message arriving. */
function AnimatedReport({ t }: { t: (typeof offerCopy)["ja"] }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.35);
  return (
    <div ref={ref} className="rounded-3xl bg-white shadow-[0_30px_70px_-30px_rgba(61,65,168,0.45)] overflow-hidden">
      <div className="flex items-center justify-between gap-3 bg-[#5A5FD6] px-6 py-4">
        <div className="flex min-w-0 items-center gap-2 text-white">
          <i className="ri-mail-open-line text-lg shrink-0" />
          <span className="min-w-0 font-sans text-base font-bold leading-snug">{t.reportTitle}</span>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FFC845] text-[#1F2350] px-3 py-0.5 text-[10px] font-extrabold tracking-wider">{t.reportTag}</span>
      </div>
      <div className="px-6 py-5" lang="en">
        <div className="text-xs text-[#1F2350]/50">{t.reportMeta}</div>
        <ul className="mt-4 space-y-3">
          {t.reportItems.map((item, i) => (
            <li
              key={item.text}
              style={{ transitionDelay: `${300 + i * 450}ms` }}
              className={`flex items-start gap-3 rounded-xl px-3 py-2 text-sm text-[#1F2350] transition-all duration-500 motion-reduce:transition-none ${
                item.status === "action" ? "bg-[#FFEDEB]" : "bg-[#F6F7FD]"
              } ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
            >
              <i className={`${statusStyle[item.status].icon} ${statusStyle[item.status].color} text-lg leading-5`} />
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Timeline whose line draws down as it scrolls into view. */
function AnimatedTimeline({ items }: { items: { when: string; what: string }[] }) {
  const { ref, inView } = useInView<HTMLOListElement>(0.3);
  const dots = ["bg-[#FF6F61]", "bg-[#17A99A]", "bg-[#5A5FD6]", "bg-[#FFC845]"];
  return (
    <ol ref={ref} className="mt-6 relative ml-2 space-y-6">
      <span className="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-[#E4F7EE]" />
      <span
        className={`absolute left-0 top-1 w-1 rounded-full bg-gradient-to-b from-[#17A99A] to-[#5A5FD6] transition-all duration-[1600ms] ease-out motion-reduce:transition-none ${inView ? "h-[calc(100%-8px)]" : "h-0"}`}
      />
      {items.map((c, i) => (
        <li
          key={c.when}
          style={{ transitionDelay: `${i * 350}ms` }}
          className={`pl-7 relative transition-all duration-500 motion-reduce:transition-none ${inView ? "opacity-100" : "opacity-0"}`}
        >
          <span className={`absolute -left-[6px] top-0.5 w-4 h-4 rounded-full ring-4 ring-white ${dots[i % dots.length]}`} />
          <div className="text-xs font-bold text-[#12897C]">{c.when}</div>
          <div className="mt-1 text-sm md:text-base text-[#1F2350]">{c.what}</div>
        </li>
      ))}
    </ol>
  );
}

export default function ProskuOfferPage() {
  const [params, setParams] = useSearchParams();
  const lang: Lang = params.get("lang") === "en" ? "en" : "ja";
  const t = offerCopy[lang];
  const isEn = lang === "en";

  const [after, setAfter] = useState(true);
  const [legal, setLegal] = useState<LegalDoc | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = "ja";
    };
  }, [lang]);

  const changeLang = (l: Lang) => {
    const next = new URLSearchParams(params);
    if (l === "en") next.set("lang", "en");
    else next.delete("lang");
    setParams(next, { replace: true });
  };

  return (
    <main lang={isEn ? "en" : "ja"} className={`min-h-screen overflow-x-clip bg-white text-[#1F2350] font-sans ${isEn ? "" : "lp-ja"}`}>
      <LpHeader lang={lang} onLang={changeLang} cta={isEn ? "Free consultation" : "無料相談"} />

      {/* Hero */}
      <section className="relative bg-[#5A5FD6] overflow-hidden pt-[110px] pb-28 md:pt-[140px] md:pb-40 [@media(min-width:768px)_and_(max-height:820px)]:pt-[104px]">
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#6E73E6]" aria-hidden="true" />
        <div className="absolute -bottom-40 right-[-120px] w-[520px] h-[520px] rounded-full bg-[#4C51C8]" aria-hidden="true" />
        <Confetti />
        <div className="relative max-w-[1300px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 ubi-fade-up">
            <a
              href="#offer"
              className="group relative inline-flex items-stretch rounded-2xl bg-[#FFC845] hover:bg-[#FFD36B] text-[#1F2350] transition cursor-pointer shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)] -rotate-1 hover:rotate-0"
            >
              <span className="flex items-center justify-center bg-[#FF6F61] text-white rounded-l-2xl px-4 md:px-5">
                <i className="ri-coupon-3-fill text-2xl md:text-3xl lp-wiggle" />
              </span>
              <span className="relative flex flex-col justify-center border-l-2 border-dashed border-[#1F2350]/25 px-4 md:px-5 py-2.5 md:py-3">
                <span aria-hidden className="absolute -top-2 -left-[9px] h-4 w-4 rounded-full bg-[#5A5FD6]" />
                <span aria-hidden className="absolute -bottom-2 -left-[9px] h-4 w-4 rounded-full bg-[#5A5FD6]" />
                <span className="text-[11px] md:text-xs font-bold tracking-wide text-[#1F2350]/75">{t.offerBadge}</span>
                <span className="text-lg md:text-2xl font-extrabold leading-tight tracking-tight text-[#D93D2F]">{t.offerBadgeMain}</span>
                <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] md:text-xs font-bold text-[#1F2350]/80"><i className="ri-time-line" />{t.offerDeadline}</span>
              </span>
            </a>
            <h1 className={`mt-6 [@media(min-width:768px)_and_(max-height:820px)]:mt-4 font-sans font-extrabold text-white leading-[1.25] tracking-tight whitespace-pre-line text-[30px] sm:text-[44px] lg:text-[38px] ${isEn ? "xl:text-[46px]" : "xl:text-[54px]"}`}>
              <MarkedTitle text={t.heroTitle} mark={t.heroTitleMark} />
            </h1>
            <p className="mt-6 [@media(min-width:768px)_and_(max-height:820px)]:mt-4 max-w-[560px] text-[15px] md:text-lg text-white/90 leading-relaxed">{t.heroLead}</p>
            <div className="mt-8 [@media(min-width:768px)_and_(max-height:820px)]:mt-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <a
                href="#consult"
                className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-[#FF6F61] hover:bg-[#FF5A4A] hover:-translate-y-0.5 text-white text-sm md:text-base font-bold transition cursor-pointer whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(255,111,97,0.9)]"
              >
                {t.ctaConsult}
                <i className="ri-arrow-right-line" />
              </a>
              <a href="#offer" className="inline-flex items-center justify-center gap-1 text-sm md:text-base font-bold text-white underline underline-offset-4 hover:text-[#FFC845] cursor-pointer">
                {t.ctaOffer}
                <i className="ri-arrow-right-s-line" />
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {t.heroChips.map((c) => (
                <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs md:text-sm font-semibold text-white">
                  <i className="ri-check-line text-[#FFC845]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[600px] lg:rotate-2 rounded-[32px] bg-white p-2.5 shadow-[0_40px_80px_-30px_rgba(20,22,80,0.6)]">
              <video
                className="w-full aspect-[16/11] object-cover rounded-[24px]"
                src={`${IMG}/hero.mp4`}
                poster={`${IMG}/hero-poster.jpg`}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
              />
            </div>
            <div className="absolute -right-2 bottom-8 md:bottom-auto md:right-auto md:-left-8 md:top-10 lp-float-slow">
              <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl">
                <span className="w-9 h-9 rounded-full bg-[#E4F7EE] text-[#12897C] flex items-center justify-center">
                  <i className="ri-mail-check-line text-lg" />
                </span>
                <div className="leading-tight">
                  <div className="text-[11px] text-[#1F2350]/50">{isEn ? "Monthly report" : "毎月のレポート"}</div>
                  <div className="text-sm font-bold text-[#1F2350]">{isEn ? "Sent in English" : "英語で届きました"}</div>
                </div>
              </div>
            </div>
            <div className="hidden md:block absolute -right-2 md:-right-6 bottom-8 md:bottom-12 lp-float-slow" style={{ animationDelay: "1.5s" }}>
              <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl">
                <span className="w-9 h-9 rounded-full bg-[#FFEDEB] text-[#E85547] flex items-center justify-center">
                  <i className="ri-calendar-check-line text-lg" />
                </span>
                <div className="leading-tight">
                  <div className="text-[11px] text-[#1F2350]/50">{isEn ? "Inspection prep" : "立入調査の準備"}</div>
                  <div className="text-sm font-bold text-[#1F2350]">{isEn ? "Checklist ready" : "点検リスト完成"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Wave fill="#ffffff" />
      </section>

      {/* Reality */}
      <section id="reality" className="relative bg-white py-20 md:py-28 scroll-mt-16">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center max-w-[820px] mx-auto">
              <Eyebrow>{t.realityLabel}</Eyebrow>
              <h2 className={`${H2} mt-5`}>{t.realityTitle}</h2>
              <p className="mt-5 text-[15px] md:text-lg text-[#1F2350]/75 leading-relaxed">{t.realityLead}</p>
            </div>
          </Reveal>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <Reveal from="zoom" className="sm:col-span-2 lg:col-span-1 lg:row-span-3">
              <div className="relative h-full min-h-[300px] rounded-3xl overflow-hidden group">
                <img src={`${IMG}/stressed.jpg`} alt={t.baImageBeforeAlt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D41A8]/90 via-[#3D41A8]/20 to-transparent" />
                <p className="absolute bottom-0 p-6 text-lg md:text-xl font-bold text-white leading-snug">
                  {isEn ? "Is Japanese paperwork taking over your day?" : "日本語の書類に一日が追われていませんか"}
                </p>
              </div>
            </Reveal>
            {t.reality.map((p, i) => {
              const a = ACCENTS[i % ACCENTS.length];
              return (
                <Reveal key={p.title} delay={(i % 2) * 120}>
                  <article className="h-full rounded-3xl bg-white border-2 border-[#F0F1FA] p-7 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(61,65,168,0.35)] transition duration-300">
                    <div className={`w-14 h-14 rounded-2xl ${a.bg} ${a.fg} flex items-center justify-center`}>
                      <i className={`${p.icon} text-2xl`} />
                    </div>
                    <h3 className="mt-5 text-lg md:text-xl font-bold leading-snug">{p.title}</h3>
                    <p className="mt-3 text-sm md:text-base text-[#1F2350]/75 leading-relaxed">{p.desc}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data */}
      <section className="relative bg-[#EEF0FF] py-20 md:py-28 overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal from="left" className="lg:col-span-5">
            <Eyebrow>{t.dataLabel}</Eyebrow>
            <h2 className={`${H2} mt-5 whitespace-pre-line`}>{t.dataTitle}</h2>
            <p className="mt-5 text-[15px] md:text-lg text-[#1F2350]/75 leading-relaxed">{t.dataLead}</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {t.dataTotals.map((d, i) => (
                <div key={d.label} className={`rounded-3xl p-6 text-white ${i === 0 ? "bg-[#FF6F61]" : "bg-[#5A5FD6]"} shadow-[0_16px_30px_-16px_rgba(31,35,80,0.5)]`}>
                  <div className="text-5xl md:text-6xl font-extrabold tabular-nums">
                    <CountUp value={Number(d.value)} />
                  </div>
                  <div className="mt-2 text-xs font-semibold text-white/85">{d.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal from="right" className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-7 md:p-10 shadow-[0_30px_60px_-30px_rgba(61,65,168,0.35)]">
              <div className="text-base md:text-lg font-bold">{t.dataListTitle}</div>
              <ul className="mt-5 space-y-3">
                {t.dataList.map((d) => {
                  const written = d.kind === "文書指摘" || d.kind === "Written";
                  return (
                    <li key={d.text} className="flex items-center gap-4 rounded-2xl bg-[#F6F7FD] px-4 py-3">
                      <span className={`text-3xl font-extrabold w-14 text-right shrink-0 tabular-nums ${written ? "text-[#E85547]" : "text-[#4A4FC4]"}`}>
                        <CountUp value={Number(d.count)} duration={1000} />
                      </span>
                      <span className="text-sm md:text-base leading-snug flex-1">{d.text}</span>
                      <span className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold ${written ? "bg-[#FFEDEB] text-[#E85547]" : "bg-[#EEF0FF] text-[#4A4FC4]"}`}>
                        {d.kind}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-5 text-[11px] text-[#1F2350]/50 leading-relaxed">{t.dataNote}</p>
              <p className="mt-1 text-[11px] text-[#1F2350]/50 leading-relaxed">{t.dataSource}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Before / After */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <Eyebrow>{t.baLabel}</Eyebrow>
              <h2 className={`${H2} mt-5`}>{t.baTitle}</h2>
            </div>
          </Reveal>
          <div className="mt-10 flex justify-center">
            <div className="inline-flex rounded-full bg-[#F0F1FA] p-1.5" role="tablist">
              {[
                { v: false, label: t.baBefore, icon: "ri-emotion-unhappy-line", on: "bg-[#8A8DA8] text-white" },
                { v: true, label: t.baAfter, icon: "ri-emotion-happy-line", on: "bg-[#17A99A] text-white" },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  role="tab"
                  aria-selected={after === b.v}
                  onClick={() => setAfter(b.v)}
                  className={`flex items-center gap-2 px-5 md:px-7 h-12 rounded-full text-sm font-bold transition cursor-pointer ${
                    after === b.v ? `${b.on} shadow-md` : "text-[#1F2350]/60 hover:text-[#1F2350]"
                  }`}
                >
                  <i className={`${b.icon} text-lg`} />
                  {b.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-10 grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative min-h-[320px] rounded-[32px] overflow-hidden">
              <img
                src={`${IMG}/stressed.jpg`}
                alt={t.baImageBeforeAlt}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${after ? "opacity-0 scale-105" : "opacity-100 scale-100 grayscale-[40%]"}`}
              />
              <img
                src={`${IMG}/classroom-uniform.webp`}
                alt={t.baImageAfterAlt}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover object-[50%_30%] transition-all duration-700 ${after ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
              />
              <span className={`absolute top-4 left-4 rounded-full px-4 py-1.5 text-xs font-bold shadow ${after ? "bg-[#17A99A] text-white" : "bg-[#8A8DA8] text-white"}`}>
                {after ? t.baAfter : t.baBefore}
              </span>
            </div>
            <ul className="lg:col-span-7 space-y-3">
              {t.baRows.map((r, i) => (
                <li key={r.scene} className={`rounded-2xl p-5 transition-colors duration-500 ${after ? "bg-[#E4F7EE]" : "bg-[#F3F3F7]"}`}>
                  <div className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#1F2350]/60">
                    <span className={`w-6 h-6 rounded-full text-[11px] flex items-center justify-center ${after ? "bg-[#17A99A] text-white" : "bg-[#C9CAD8] text-white"}`}>{i + 1}</span>
                    {r.scene}
                  </div>
                  <div key={`${after}`} className="mt-2 flex items-start gap-3 ubi-fade-up">
                    <i className={`text-xl leading-6 ${after ? "ri-checkbox-circle-fill text-[#17A99A]" : "ri-close-circle-line text-[#8A8DA8]"}`} />
                    <p className={`text-[15px] md:text-lg leading-relaxed ${after ? "font-semibold" : "text-[#1F2350]/60"}`}>{after ? r.after : r.before}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="relative bg-[#5A5FD6] py-24 md:py-32 overflow-hidden">
        <Wave fill="#ffffff" flip />
        <div className="absolute -bottom-40 -left-32 w-[460px] h-[460px] rounded-full bg-[#6E73E6]" aria-hidden="true" />
        <Confetti variant={1} />
        <div className="relative max-w-[1300px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center max-w-[860px] mx-auto">
              <Eyebrow light>{t.visionLabel}</Eyebrow>
              <h2 className={`${H2} mt-5 text-white whitespace-pre-line`}>{t.visionTitle}</h2>
              <p className="mt-5 text-[15px] md:text-lg text-white/90 leading-relaxed">{t.visionLead}</p>
            </div>
          </Reveal>
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {t.vision.map((v, i) => {
              const a = ACCENTS[i % ACCENTS.length];
              return (
                <Reveal key={v.title} delay={i * 120}>
                  <article className={`group h-full rounded-3xl overflow-hidden bg-white shadow-[0_24px_50px_-24px_rgba(20,22,80,0.6)] ${i % 2 ? "xl:translate-y-6" : ""}`}>
                    <div className="relative h-48">
                      <div className="absolute inset-0 overflow-hidden">
                        {v.image && <img src={v.image} alt={v.imageAlt ?? ""} loading="lazy" style={{ objectPosition: v.imagePos ?? "50% 25%" }} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />}
                      </div>
                      <div className={`absolute -bottom-6 left-5 w-14 h-14 rounded-2xl ${a.bar} text-white flex items-center justify-center shadow-lg`}>
                        <i className={`${v.icon} text-2xl`} />
                      </div>
                    </div>
                    <div className="p-6 pt-9">
                      <h3 className="text-lg md:text-xl font-bold leading-snug">{v.title}</h3>
                      <p className="mt-3 text-sm md:text-base text-[#1F2350]/75 leading-relaxed">{v.desc}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
        <Wave fill="#E4F7EE" />
      </section>

      {/* How it works */}
      <section className="bg-[#E4F7EE] py-20 md:py-28">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <Eyebrow>{t.howLabel}</Eyebrow>
              <h2 className={`${H2} mt-5`}>{t.howTitle}</h2>
            </div>
          </Reveal>
          <div className="mt-12 grid lg:grid-cols-2 gap-10 items-start">
            <Reveal from="left">
              <figure className="relative lg:-rotate-1">
                <img
                  src={`${IMG}/owner.jpg`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="hidden md:block absolute -bottom-12 -right-6 w-40 h-40 rounded-3xl object-cover shadow-xl ring-8 ring-white z-10 rotate-3"
                />
                <AnimatedReport t={t} />
                <figcaption className="mt-3 text-[11px] text-[#1F2350]/55">{t.reportCaption}</figcaption>
              </figure>
            </Reveal>
            <Reveal from="right">
              <div className="rounded-3xl bg-white p-7 md:p-8 shadow-[0_30px_60px_-30px_rgba(18,137,124,0.35)]">
                <div className="text-base md:text-lg font-bold">{t.calendarTitle}</div>
                <AnimatedTimeline items={t.calendar} />
                <p className="mt-6 pt-5 border-t border-[#EEF0F5] text-[11px] text-[#1F2350]/50 leading-relaxed">{t.calendarSource}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services + strengths */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <Eyebrow>{t.servicesLabel}</Eyebrow>
              <h2 className={`${H2} mt-5`}>{t.servicesTitle}</h2>
            </div>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.services.map((s, i) => {
              const a = ACCENTS[i % ACCENTS.length];
              return (
                <Reveal key={s.title} delay={(i % 3) * 100}>
                  <article className={`h-full rounded-3xl ${a.bg} p-7 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(31,35,80,0.35)] transition duration-300`}>
                    <div className="flex items-start justify-between">
                      <div className={`w-14 h-14 rounded-2xl bg-white ${a.fg} flex items-center justify-center shadow-sm`}>
                        <i className={`${s.icon} text-2xl`} />
                      </div>
                      <span className={`text-xs font-extrabold ${a.fg}`}>{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-5 text-lg md:text-xl font-bold leading-snug">{s.title}</h3>
                    <p className="mt-3 text-sm md:text-base text-[#1F2350]/75 leading-relaxed">{s.desc}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10">
            <div className="grid md:grid-cols-2 gap-5">
              {t.strengths.map((s, i) => (
                <Reveal key={s.title} delay={i * 120}>
                  <article className="h-full flex gap-5 rounded-3xl bg-[#EEF0FF] text-[#1F2350] p-7 md:p-8">
                    <div className={`w-14 h-14 rounded-2xl ${i ? "bg-[#FFC845] text-[#1F2350]" : "bg-[#5A5FD6] text-white"} flex items-center justify-center flex-shrink-0`}>
                      <i className={`${s.icon} text-2xl`} />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold leading-snug">{s.title}</h3>
                      <p className="mt-3 text-sm md:text-base text-[#1F2350]/75 leading-relaxed">{s.desc}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Offer + pricing */}
      <section id="offer" className="relative bg-[#FFF2DE] py-20 md:py-28 scroll-mt-16 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FFE1B0]" aria-hidden="true" />
        <div className="absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-[#FFD9D4]" aria-hidden="true" />
        <div className="relative max-w-[1100px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <Eyebrow>{t.offerLabel}</Eyebrow>
              <div className="mt-6 flex justify-center">
                <div className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-[#FF6F61] text-white flex items-center justify-center -rotate-6 shadow-[0_20px_40px_-15px_rgba(255,111,97,0.8)] lp-wiggle">
                  <div className="leading-none text-center">
                    <div className="text-6xl md:text-7xl font-extrabold tabular-nums">
                      <CountUp value={10} duration={900} />
                      <span className="text-3xl md:text-4xl">%</span>
                    </div>
                    <div className="mt-1 text-sm md:text-base font-extrabold tracking-widest">OFF</div>
                  </div>
                </div>
              </div>
              <h2 className={`${H2} mt-8`}>{t.offerTitle}</h2>
              <p className="mt-4 text-[15px] md:text-lg text-[#1F2350]/75 leading-relaxed">{t.offerLead}</p>
            </div>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {t.plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 150} from="zoom">
                <article
                  className={`relative h-full rounded-3xl bg-white p-8 md:p-10 flex flex-col shadow-[0_24px_50px_-28px_rgba(31,35,80,0.4)] hover:-translate-y-1 transition duration-300 ${
                    p.recommended ? "ring-2 ring-[#FF6F61]" : ""
                  }`}
                >
                  {p.recommended && (
                    <span className="absolute -top-3 left-8 whitespace-nowrap rounded-full bg-[#FF6F61] px-3 py-1 text-xs font-bold text-white">{t.recommendedLabel}</span>
                  )}
                  {!p.recommended && <span className="text-xs font-bold text-[#12897C]">{t.entryLabel}</span>}
                  <div className={`${p.recommended ? "" : "mt-1"} text-xl font-bold`}>{p.name}</div>
                  <div className="mt-5 text-sm text-[#1F2350]/45 line-through">{p.regular}</div>
                  <div className="mt-1 flex items-baseline flex-wrap gap-x-1.5">
                    <span className="whitespace-nowrap text-4xl md:text-5xl font-extrabold text-[#E85547]">{p.offer}</span>
                    {p.unit && <span className="text-sm font-semibold">{p.unit}</span>}
                  </div>
                  <div className="mt-2 text-xs text-[#1F2350]/55">{p.note}</div>
                  <p className="mt-6 pt-6 border-t border-[#F0F1FA] text-sm md:text-base text-[#1F2350]/75 leading-relaxed">{p.desc}</p>
                  {p.features && (
                    <ul className="mt-4 space-y-2.5">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm leading-relaxed text-[#1F2350]/85">
                          <i className="ri-check-line text-base leading-5 text-[#FF6F61]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
          <ul className="mt-8 space-y-1 text-xs text-[#1F2350]/65 leading-relaxed">
            {t.offerTerms.map((term) => (
              <li key={term}>※ {term}</li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <a
              href="#consult"
              className="inline-flex items-center justify-center gap-2 h-14 px-10 rounded-full bg-[#FF6F61] hover:bg-[#FF5A4A] hover:-translate-y-0.5 text-white text-sm md:text-base font-bold transition cursor-pointer whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(255,111,97,0.9)]"
            >
              <i className="ri-video-chat-line" />
              {t.formSubmit}
            </a>
          </div>
        </div>
      </section>

      {/* Flow */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <Eyebrow>{t.flowLabel}</Eyebrow>
              <h2 className={`${H2} mt-5`}>{t.flowTitle}</h2>
            </div>
          </Reveal>
          <ol className="mt-12 grid md:grid-cols-3 gap-6">
            {t.flow.map((s, i) => {
              const a = ACCENTS[[1, 2, 0][i]];
              return (
                <Reveal key={s.title} delay={i * 180}>
                  <li className={`relative h-full rounded-3xl ${a.bg} p-7 text-center`}>
                    <div className={`mx-auto w-16 h-16 rounded-full ${a.bar} text-white flex items-center justify-center shadow-lg`}>
                      <i className={`${s.icon} text-3xl`} />
                    </div>
                    <div className={`mt-4 text-xs font-extrabold tracking-widest ${a.fg}`}>STEP {i + 1}</div>
                    <h3 className="mt-2 text-lg md:text-xl font-bold leading-snug">{s.title}</h3>
                    <p className="mt-3 text-sm md:text-base text-[#1F2350]/75 leading-relaxed">{s.desc}</p>
                    {i < t.flow.length - 1 && (
                      <i className="hidden md:flex ri-arrow-right-line absolute top-1/2 -right-5 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#1F2350] shadow-md items-center justify-center z-10 text-lg" />
                    )}
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#E6F3FF] py-20 md:py-28">
        <div className="max-w-[900px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <Eyebrow>{t.faqLabel}</Eyebrow>
              <h2 className={`${H2} mt-5`}>{t.faqTitle}</h2>
            </div>
          </Reveal>
          <div className="mt-12 space-y-3">
            {t.faq.map((item, i) => (
              <details key={item.q} open={i === 0} className="group rounded-2xl bg-white px-6 py-5 shadow-[0_10px_30px_-20px_rgba(43,127,201,0.5)]">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-base font-bold">
                  <span className="flex items-start gap-3">
                    <span className="w-7 h-7 shrink-0 rounded-full bg-[#4AA3F0] text-white text-sm flex items-center justify-center">Q</span>
                    {item.q}
                  </span>
                  <i className="ri-add-line text-xl text-[#2B7FC9] transition group-open:rotate-45" />
                </summary>
                <p className="mt-4 pl-10 text-sm md:text-base text-[#1F2350]/75 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation form */}
      <section id="consult" className="relative bg-[#EEF0FF] py-20 md:py-28 scroll-mt-16 overflow-hidden">
        <div className="relative max-w-[1300px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 lg:items-center">
          <div className="lg:col-span-5">
            <Eyebrow>{t.formLabel}</Eyebrow>
            <h2 className={`${H2} mt-5`}>{t.formTitle}</h2>
            <p className="mt-5 text-[15px] md:text-lg text-[#1F2350]/75 leading-relaxed">{t.formLead}</p>
            <ul className="mt-8 grid grid-cols-3 gap-3 text-center">
              {[
                { icon: "ri-time-line", text: isEn ? "30 min, online" : "30分・オンライン", a: ACCENTS[1] },
                { icon: "ri-translate-2", text: isEn ? "EN or JA" : "日本語・英語", a: ACCENTS[2] },
                { icon: "ri-gift-line", text: isEn ? "Free" : "無料", a: ACCENTS[3] },
              ].map((item) => (
                <li key={item.text} className="rounded-2xl bg-white p-4">
                  <span className={`mx-auto w-11 h-11 rounded-full ${item.a.bg} ${item.a.fg} flex items-center justify-center`}>
                    <i className={`${item.icon} text-xl`} />
                  </span>
                  <div className="mt-2 text-xs font-bold">{item.text}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <ConsultWizard key={lang} lang={lang} onOpenLegal={setLegal} />
          </div>
        </div>
      </section>

      {/* Mobile sticky CTA */}
      <a
        href="#consult"
        className="sm:hidden fixed bottom-4 inset-x-4 z-40 flex items-center justify-center gap-2 h-12 rounded-full bg-[#FF6F61] text-white text-sm font-bold shadow-xl"
      >
        <i className="ri-video-chat-line" />
        {isEn ? "Book a free 30-min consultation" : "無料30分相談を申し込む"}
      </a>

      <LpFooter isEn={isEn} onOpenLegal={setLegal} />
      {legal && <LegalModal doc={legal} isEn={isEn} onClose={() => setLegal(null)} />}
    </main>
  );
}
