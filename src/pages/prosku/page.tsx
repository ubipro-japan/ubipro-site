import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Header from "@/pages/home/components/Header";
import Footer from "@/pages/home/components/Footer";
import { proskuCopy, type Lang } from "@/pages/prosku/content";
import { Reveal } from "@/pages/prosku/offer/motion";

const SUBMIT_URL = "https://api.web3forms.com/submit";
// Web3Forms access key registered to prosku_info@ubipro.net.
// Web3Forms delivers each key's submissions to the email it was registered with,
// so this must be a separate key from the main contact form.
const PROSKU_WEB3FORMS_ACCESS_KEY = "6e101580-8e00-41c1-953d-bc3e1a29f74f";

const inputClass =
  "w-full h-12 px-4 rounded-xl border border-[#1F2350]/15 bg-white text-sm text-[#1F2350] focus:outline-none focus:border-[#5A5FD6] focus:ring-2 focus:ring-[#5A5FD6]/25";

// Same palette as the PROSKU sales LP (/prosku-offer).
// indigo #5A5FD6 / coral #FF6F61 / sun #FFC845 / teal #17A99A / ink #1F2350
const ACCENTS = [
  { bg: "bg-[#FFEDEB]", fg: "text-[#E85547]" },
  { bg: "bg-[#E4F7EE]", fg: "text-[#12897C]" },
  { bg: "bg-[#EEF0FF]", fg: "text-[#4A4FC4]" },
  { bg: "bg-[#FFF2DE]", fg: "text-[#C98A00]" },
  { bg: "bg-[#FFEDF4]", fg: "text-[#D1477F]" },
  { bg: "bg-[#E6F3FF]", fg: "text-[#2B7FC9]" },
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

function Wave({ fill }: { fill: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute left-0 bottom-0 w-full h-10 md:h-16">
      <path d="M0,48 C240,88 480,8 720,36 C960,64 1200,92 1440,40 L1440,80 L0,80 Z" fill={fill} />
    </svg>
  );
}

function LangToggle({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div className="inline-flex rounded-full bg-white/15 p-1" role="group" aria-label="Language">
      {(["ja", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          aria-pressed={lang === l}
          className={`px-4 h-8 rounded-full text-xs font-bold transition cursor-pointer ${
            lang === l ? "bg-white text-[#3D41A8]" : "text-white/85 hover:text-[#FFC845]"
          }`}
        >
          {l === "ja" ? "日本語" : "English"}
        </button>
      ))}
    </div>
  );
}

export default function ProskuPage() {
  const [params, setParams] = useSearchParams();
  const lang: Lang = params.get("lang") === "en" ? "en" : "ja";
  const t = proskuCopy[lang];
  const f = t.form;

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");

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
    setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    const formData = new FormData(formEl);

    // Honeypot
    if ((formData.get("contact_alt") || "").toString().trim()) {
      setStatus("success");
      formEl.reset();
      return;
    }
    formData.delete("contact_alt");

    setSubmitting(true);
    setStatus("idle");
    setFormError("");

    if (!PROSKU_WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setFormError(f.errorGeneric);
      setSubmitting(false);
      return;
    }

    try {
      const payload: Record<string, string> = {
        access_key: PROSKU_WEB3FORMS_ACCESS_KEY,
        subject: "【PROSKU】無料30分オンライン相談のお申し込み",
        from_name: "UbiPro Website (PROSKU)",
        page_language: lang === "en" ? "English" : "日本語",
      };
      const topics = formData.getAll("topics").map((v) => v.toString());
      formData.delete("topics");
      formData.forEach((value, key) => {
        payload[key] = value.toString();
      });
      if (topics.length) payload.topics = topics.join(" / ");
      if (payload.email) payload.replyto = payload.email;

      const response = await fetch(SUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      let parsed: { success?: boolean; message?: string } = {};
      try {
        parsed = JSON.parse(await response.text());
      } catch {
        // keep empty
      }
      if (response.ok && parsed?.success) {
        setStatus("success");
        formEl.reset();
      } else {
        setStatus("error");
        setFormError(parsed?.message ? `${f.errorGeneric} (${parsed.message})` : f.errorGeneric);
      }
    } catch (err) {
      setStatus("error");
      setFormError(`${f.errorNetwork} (${(err as Error)?.message || "network"})`);
    } finally {
      setSubmitting(false);
    }
  };

  const isEn = lang === "en";

  return (
    <main lang={lang} className={`min-h-screen bg-white text-[#1F2350] ${isEn ? "" : "lp-ja"}`}>
      <Header />

      {/* Hero */}
      <section className="relative bg-[#5A5FD6] overflow-hidden pt-[104px] md:pt-[128px] pb-24 md:pb-36">
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#6E73E6]" aria-hidden="true" />
        <div className="absolute -bottom-40 right-[-120px] w-[520px] h-[520px] rounded-full bg-[#4C51C8]" aria-hidden="true" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="absolute top-[24%] right-[47%] w-3 h-3 rounded-full bg-[#7BE0D3] lp-float" />
          <span className="absolute bottom-[16%] right-[44%] w-5 h-5 rounded-md -rotate-12 bg-[#FFC845]/80 lp-float" style={{ animationDelay: "0.8s" }} />
          <span className="absolute top-[18%] right-[6%] w-3.5 h-3.5 rounded-full bg-white/70 lp-float" style={{ animationDelay: "1.6s" }} />
        </div>

        <div className="relative max-w-[1300px] mx-auto px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label={isEn ? "Breadcrumb" : "パンくず"} className="flex flex-wrap items-center gap-2 text-xs text-white/75">
              <Link to="/" className="hover:text-[#FFC845] transition cursor-pointer">
                {isEn ? "Home" : "ホーム"}
              </Link>
              <i className="ri-arrow-right-s-line text-[10px]" />
              <Link to="/#group" className="hover:text-[#FFC845] transition cursor-pointer">
                {isEn ? "Services" : "事業紹介"}
              </Link>
              <i className="ri-arrow-right-s-line text-[10px]" />
              <span className="text-white font-semibold">{t.breadcrumb}</span>
            </nav>
            <LangToggle lang={lang} onChange={changeLang} />
          </div>

          <div className="mt-10 md:mt-14 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-6 ubi-fade-up">
              <Eyebrow light>{t.eyebrow}</Eyebrow>
              <h1 className="mt-6 font-sans font-extrabold text-white leading-[1.2] tracking-tight whitespace-pre-line text-[30px] sm:text-5xl lg:text-6xl xl:text-7xl">
                {t.heroTitle}
              </h1>
              <p className="mt-6 max-w-[560px] text-[15px] md:text-lg text-white/90 leading-relaxed">{t.heroLead}</p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <a
                  href="#consult"
                  className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-[#FF6F61] hover:bg-[#FF5A4A] hover:-translate-y-0.5 text-white text-sm md:text-base font-bold transition cursor-pointer whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(255,111,97,0.9)]"
                >
                  <i className="ri-video-chat-line" />
                  {t.ctaConsult}
                </a>
                <a href="#pricing" className="inline-flex items-center justify-center gap-1 text-sm md:text-base font-bold text-white underline underline-offset-4 hover:text-[#FFC845] cursor-pointer whitespace-nowrap">
                  {t.ctaPricing}
                  <i className="ri-arrow-right-s-line" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-[560px] lg:rotate-2 rounded-[32px] bg-white p-2.5 shadow-[0_40px_80px_-30px_rgba(20,22,80,0.6)]">
                <img
                  src="/images/prosku-offer/classroom-uniform.webp"
                  alt={isEn ? "A teacher reading a picture book with a boy in school uniform" : "制服を着た男の子に絵本を読む先生"}
                  className="w-full aspect-[16/11] object-cover object-[50%_30%] rounded-[24px]"
                />
              </div>
              <div className="absolute -right-2 bottom-8 md:bottom-auto md:right-auto md:-left-8 md:top-10 lp-float-slow">
                <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl">
                  <span className="w-9 h-9 rounded-full bg-[#E4F7EE] text-[#12897C] flex items-center justify-center">
                    <i className="ri-mail-check-line text-lg" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] text-[#1F2350]/50">{isEn ? "Monthly report" : "毎月のレポート"}</div>
                    <div className="text-sm font-bold text-[#1F2350]">{isEn ? "Sent in English" : "英語でお届け"}</div>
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
        </div>
        <Wave fill="#ffffff" />
      </section>

      {/* Pains */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <Eyebrow>{t.painsLabel}</Eyebrow>
              <h2 className={`${H2} mt-5`}>{t.painsTitle}</h2>
            </div>
          </Reveal>
          <div className="mt-12 grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {t.pains.map((p, i) => {
              const a = ACCENTS[i % ACCENTS.length];
              return (
                <Reveal key={p.title} delay={i * 100}>
                  <article className={`h-full rounded-3xl ${a.bg} p-7 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(31,35,80,0.35)] transition duration-300`}>
                    <div className={`w-14 h-14 rounded-2xl bg-white ${a.fg} flex items-center justify-center shadow-sm`}>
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

      {/* Why */}
      <section className="relative bg-[#EEF0FF] py-24 md:py-32 overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-7">
            <Eyebrow>{t.whyLabel}</Eyebrow>
            <h2 className={`${H2} mt-5`}>{t.whyTitle}</h2>
            <div className="mt-8 space-y-4">
              {t.whyBody.map((para) => (
                <p key={para} className="text-[15px] md:text-lg text-[#1F2350]/80 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" from="zoom" delay={150}>
            <div className="rounded-[32px] bg-white p-8 md:p-10 shadow-[0_30px_60px_-30px_rgba(31,35,80,0.35)]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF2DE] px-4 py-1.5 text-xs font-bold text-[#C98A00]">
                <i className="ri-hand-coin-line" />
                {t.whyFigureLabel}
              </div>
              <dl className="mt-6 space-y-4">
                {t.whyFigures.map((fig, i) => (
                  <div key={fig.age} className="flex items-baseline flex-wrap gap-x-3 gap-y-1">
                    <dt className="min-w-16 shrink-0 whitespace-nowrap text-sm md:text-base font-bold text-[#1F2350]/80">{fig.age}</dt>
                    <dd className="flex items-baseline gap-2">
                      <span className={`font-sans text-4xl md:text-5xl font-extrabold tracking-tight ${i ? "text-[#17A99A]" : "text-[#FF6F61]"}`}>{fig.value}</span>
                      <span className="text-sm text-[#1F2350]/70">{t.whyFigureUnit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 pt-5 border-t border-[#1F2350]/10 text-xs text-[#1F2350]/55 leading-relaxed">{t.whyFootnote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-24 md:py-32">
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
        </div>
      </section>

      {/* Strengths */}
      <section className="bg-[#E4F7EE] py-24 md:py-32">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <Eyebrow>{t.strengthsLabel}</Eyebrow>
              <h2 className={`${H2} mt-5`}>{t.strengthsTitle}</h2>
            </div>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-2 gap-5">
            {t.strengths.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <article className="h-full flex gap-5 rounded-3xl bg-white p-7 md:p-8">
                  <div className={`w-14 h-14 rounded-2xl ${i ? "bg-[#FFC845] text-[#1F2350]" : "bg-[#17A99A] text-white"} flex items-center justify-center flex-shrink-0`}>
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
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-[#FFF2DE] py-24 md:py-32 scroll-mt-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <Eyebrow>{t.pricingLabel}</Eyebrow>
              <h2 className={`${H2} mt-5`}>{t.pricingTitle}</h2>
            </div>
          </Reveal>
          {(() => {
            const [entry, ...monthly] = t.plans;
            return (
              <>
                <Reveal>
                  <article className="mt-12 rounded-[28px] bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-8 shadow-[0_24px_50px_-30px_rgba(31,35,80,0.35)]">
                    <div className="flex items-center gap-3 md:w-[260px] shrink-0">
                      <span className="w-11 h-11 rounded-2xl bg-[#E4F7EE] text-[#12897C] flex items-center justify-center shrink-0">
                        <i className="ri-stethoscope-line text-xl" />
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[#12897C]">{t.entryLabel}</div>
                        <div className="text-xl font-bold">{entry.name}</div>
                      </div>
                    </div>
                    <div className="flex items-baseline flex-wrap gap-x-1.5 shrink-0">
                      <span className="font-sans text-4xl font-extrabold tracking-tight text-[#17A99A]">{entry.price}</span>
                      {entry.unit && <span className="text-sm text-[#1F2350]/70">{entry.unit}</span>}
                      <span className="ml-1 text-xs text-[#1F2350]/55">{entry.note}</span>
                    </div>
                    <p className="text-sm md:text-base text-[#1F2350]/75 leading-relaxed md:border-l md:border-[#1F2350]/10 md:pl-8">{entry.desc}</p>
                  </article>
                </Reveal>
                <div className="mt-6 grid lg:grid-cols-3 gap-5">
                  {monthly.map((p, i) => (
                    <Reveal key={p.name} delay={i * 120}>
                      <article
                        className={`relative h-full rounded-[28px] bg-white p-7 md:p-8 flex flex-col shadow-[0_24px_50px_-30px_rgba(31,35,80,0.35)] ${
                          p.recommended ? "ring-2 ring-[#FF6F61]" : ""
                        }`}
                      >
                        {p.recommended && (
                          <span className="absolute -top-3 left-7 whitespace-nowrap rounded-full bg-[#FF6F61] px-3 py-1 text-xs font-bold text-white">{t.recommendedLabel}</span>
                        )}
                        <div className="flex items-center justify-between gap-3">
                          <div className="text-xl font-bold">{p.name}</div>
                          {p.tag && <span className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${ACCENTS[[2, 0, 3][i]].bg} ${ACCENTS[[2, 0, 3][i]].fg}`}>{p.tag}</span>}
                        </div>
                        <div className="mt-5 flex items-baseline flex-wrap gap-x-1.5">
                          <span className={`whitespace-nowrap font-sans text-[32px] xl:text-4xl font-extrabold tracking-tight ${p.recommended ? "text-[#FF6F61]" : "text-[#5A5FD6]"}`}>{p.price}</span>
                          {p.unit && <span className="text-sm text-[#1F2350]/70">{p.unit}</span>}
                        </div>
                        <div className="mt-1 text-xs text-[#1F2350]/55">{p.note}</div>
                        <p className="mt-4 text-sm md:text-base text-[#1F2350]/80 leading-relaxed">{p.desc}</p>
                        <ul className="mt-5 pt-5 border-t border-[#1F2350]/10 space-y-2.5">
                          {p.features?.map((f, j) => (
                            <li key={f} className={`flex items-start gap-2 text-sm leading-relaxed ${j === 0 && i > 0 ? "font-bold" : "text-[#1F2350]/85"}`}>
                              <i className={`ri-check-line text-base leading-5 ${p.recommended ? "text-[#FF6F61]" : "text-[#5A5FD6]"}`} />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </article>
                    </Reveal>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl bg-white/70 px-5 py-4 flex items-start gap-3 text-sm md:text-base text-[#1F2350]/85 leading-relaxed">
                  <i className="ri-question-line text-lg text-[#C98A00] leading-6" />
                  {t.planCompare}
                </div>
                <p className="mt-3 text-xs text-[#1F2350]/60 leading-relaxed">※ {t.pricingNote}</p>
              </>
            );
          })()}
        </div>
      </section>

      {/* Consultation form */}
      <section id="consult" className="relative bg-[#EEF0FF] py-24 md:py-32 scroll-mt-24 overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <Eyebrow>{t.formLabel}</Eyebrow>
            <h2 className={`${H2} mt-5`}>{t.formTitle}</h2>
            <p className="mt-6 text-[15px] md:text-lg text-[#1F2350]/80 leading-relaxed">{t.formLead}</p>
            <ul className="mt-8 space-y-3 text-sm md:text-base font-semibold">
              {[
                { icon: "ri-time-line", text: isEn ? "30 minutes, online" : "30分・オンライン", a: ACCENTS[0] },
                { icon: "ri-translate-2", text: isEn ? "English or Japanese" : "日本語・英語どちらでも", a: ACCENTS[1] },
                { icon: "ri-gift-line", text: isEn ? "Free of charge" : "無料", a: ACCENTS[3] },
              ].map((item) => (
                <li key={item.text} className="flex items-center gap-3">
                  <span className={`w-10 h-10 rounded-2xl ${item.a.bg} ${item.a.fg} flex items-center justify-center`}>
                    <i className={`${item.icon} text-lg`} />
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} id="prosku-consult-form" className="rounded-[32px] bg-white p-6 md:p-10 shadow-[0_30px_60px_-30px_rgba(31,35,80,0.35)]">
              <input
                type="text"
                name="contact_alt"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                readOnly
                className="contact-alt-field"
              />

              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-sm font-bold text-[#1F2350]/80 mb-2">
                    {f.name} <span className="text-[#E85547]">*</span>
                  </span>
                  <input type="text" name="name" required maxLength={100} className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-sm font-bold text-[#1F2350]/80 mb-2">
                    {f.facility} <span className="text-[#E85547]">*</span>
                  </span>
                  <input type="text" name="facility" required maxLength={120} className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-sm font-bold text-[#1F2350]/80 mb-2">
                    {f.email} <span className="text-[#E85547]">*</span>
                  </span>
                  <input type="email" name="email" required maxLength={120} className={inputClass} placeholder="you@example.com" />
                </label>
                <label className="block">
                  <span className="block text-sm font-bold text-[#1F2350]/80 mb-2">{f.phone}</span>
                  <input type="tel" name="phone" maxLength={30} className={inputClass} />
                </label>
              </div>

              <fieldset className="mt-5">
                <legend className="block text-sm font-bold text-[#1F2350]/80 mb-2">{f.language}</legend>
                <div className="flex gap-6">
                  {[f.languageJa, f.languageEn].map((label, i) => (
                    <label key={label} className="flex items-center gap-2 text-sm md:text-base text-[#1F2350] cursor-pointer">
                      <input
                        type="radio"
                        name="consult_language"
                        value={i === 0 ? "日本語" : "English"}
                        defaultChecked={isEn ? i === 1 : i === 0}
                        key={`${lang}-${i}`}
                        className="w-4 h-4 accent-[#5A5FD6] cursor-pointer"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mt-5">
                <legend className="block text-sm font-bold text-[#1F2350]/80 mb-2">{f.topics}</legend>
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                  {f.topicOptions.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 text-sm md:text-base text-[#1F2350] cursor-pointer">
                      <input type="checkbox" name="topics" value={opt} className="w-4 h-4 accent-[#5A5FD6] cursor-pointer" />
                      {opt}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="block mt-5">
                <span className="block text-sm font-bold text-[#1F2350]/80 mb-2">{f.message}</span>
                <textarea
                  name="message"
                  maxLength={1000}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-[#1F2350]/15 bg-white text-sm text-[#1F2350] focus:outline-none focus:border-[#5A5FD6] focus:ring-2 focus:ring-[#5A5FD6]/25 resize-none"
                  placeholder={f.messagePlaceholder}
                />
              </label>

              <label className="flex items-start gap-3 mt-5 cursor-pointer">
                <input type="checkbox" name="agree" required value="agreed" className="mt-1 w-4 h-4 accent-[#5A5FD6] cursor-pointer" />
                <span className="text-xs md:text-sm text-[#1F2350]/75 leading-relaxed">
                  {f.agreePrefix}
                  <Link to="/terms" className="text-[#4A4FC4] underline cursor-pointer">{f.terms}</Link>
                  {f.and}
                  <Link to="/privacy" className="text-[#4A4FC4] underline cursor-pointer">{f.privacy}</Link>
                  {f.agreeSuffix}
                </span>
              </label>

              {status === "success" && (
                <div className="mt-5 p-4 rounded-2xl bg-[#E4F7EE] border border-[#17A99A]/40 flex items-start gap-3">
                  <i className="ri-check-double-line text-xl text-[#12897C] mt-0.5" />
                  <div className="text-sm text-[#1F2350]">
                    <div className="font-semibold">{f.success}</div>
                    <div className="text-[#1F2350]/70 text-xs mt-1">{f.successSub}</div>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="mt-5 p-4 rounded-2xl bg-[#FFEDEB] border border-[#FF6F61]/40 flex items-start gap-3">
                  <i className="ri-error-warning-line text-xl text-[#E85547] mt-0.5" />
                  <div className="text-sm text-[#1F2350]">
                    <div className="font-semibold">{f.errorTitle}</div>
                    <div className="text-[#1F2350]/70 text-xs mt-1">{formError}</div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`mt-8 w-full h-14 rounded-full font-bold text-sm md:text-base transition cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 ${
                  submitting ? "bg-[#FF6F61]/50 text-white cursor-not-allowed" : "bg-[#FF6F61] hover:bg-[#FF5A4A] text-white shadow-[0_12px_28px_-10px_rgba(255,111,97,0.9)]"
                }`}
              >
                {submitting ? (
                  <>
                    <i className="ri-loader-4-line animate-spin" />
                    {f.sending}
                  </>
                ) : (
                  <>
                    <i className="ri-send-plane-2-line" />
                    {f.submit}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
