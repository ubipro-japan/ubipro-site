import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Header from "@/pages/home/components/Header";
import Footer from "@/pages/home/components/Footer";
import { proskuCopy, type Lang } from "@/pages/prosku/content";

const SUBMIT_URL = "https://api.web3forms.com/submit";
// Web3Forms access key registered to prosku_info@ubipro.net.
// Web3Forms delivers each key's submissions to the email it was registered with,
// so this must be a separate key from the main contact form.
const PROSKU_WEB3FORMS_ACCESS_KEY = "6e101580-8e00-41c1-953d-bc3e1a29f74f";

const inputClass =
  "w-full h-11 px-4 rounded-md border border-background-300 bg-background-50 text-sm text-foreground-900 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200";

function SectionLabel({ label, center = false, light = false }: { label: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 mb-5 ${center ? "justify-center" : ""}`}>
      <span className={`w-10 h-px ${light ? "bg-accent-300" : "bg-primary-500"}`} />
      <span className={`font-eng-label text-[11px] ${light ? "text-primary-200" : "text-primary-700"}`}>{label}</span>
      {center && <span className={`w-10 h-px ${light ? "bg-accent-300" : "bg-primary-500"}`} />}
    </div>
  );
}

function LangToggle({ lang, onChange }: { lang: Lang; onChange: (l: Lang) => void }) {
  return (
    <div className="inline-flex rounded-full border border-background-50/30 p-1 bg-secondary-950/40" role="group" aria-label="Language">
      {(["ja", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          aria-pressed={lang === l}
          className={`px-4 h-8 rounded-full text-xs font-semibold transition cursor-pointer ${
            lang === l ? "bg-background-50 text-secondary-900" : "text-background-100/80 hover:text-accent-300"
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
    <main className="min-h-screen bg-background-50 text-foreground-900">
      <Header />

      {/* Hero */}
      <section className="relative bg-secondary-900 pt-[104px] md:pt-[128px] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/images/prosku.jpg"
            alt={isEn ? "PROSKU administrative support for international preschools" : "PROSKU インターナショナルプリスクール向け行政事務サポート"}
            className="w-full h-full object-cover object-top opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary-950/95 via-secondary-900/85 to-secondary-900/45" />
        </div>

        <div className="relative max-w-[1300px] mx-auto px-6 md:px-10 pb-16 md:pb-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label={isEn ? "Breadcrumb" : "パンくず"} className="flex flex-wrap items-center gap-2 text-[11px] text-background-100/70">
              <Link to="/" className="hover:text-accent-300 transition cursor-pointer">
                {isEn ? "Home" : "ホーム"}
              </Link>
              <i className="ri-arrow-right-s-line text-[10px]" />
              <Link to="/#group" className="hover:text-accent-300 transition cursor-pointer">
                {isEn ? "Services" : "事業紹介"}
              </Link>
              <i className="ri-arrow-right-s-line text-[10px]" />
              <span className="text-background-50">{t.breadcrumb}</span>
            </nav>
            <LangToggle lang={lang} onChange={changeLang} />
          </div>

          <div className="mt-8 md:mt-12 max-w-[1100px] ubi-fade-up">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-secondary-500" />
              <span className="font-eng-label text-[11px] text-primary-200">{t.eyebrow}</span>
            </div>
            <h1
              className={`mt-5 font-heading font-semibold text-background-50 leading-[1.18] tracking-tight whitespace-pre-line ${
                "text-[27px] sm:text-5xl lg:text-7xl"
              }`}
            >
              {t.heroTitle}
            </h1>
            <p className="mt-6 text-sm md:text-base text-background-100/90 leading-relaxed">{t.heroLead}</p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#consult"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-md bg-primary-600 hover:bg-primary-500 text-background-50 text-sm font-semibold transition cursor-pointer whitespace-nowrap"
              >
                <i className="ri-video-chat-line" />
                {t.ctaConsult}
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-md border border-background-50/40 hover:border-accent-400 hover:text-accent-300 text-background-50 text-sm font-semibold transition cursor-pointer whitespace-nowrap"
              >
                <i className="ri-price-tag-3-line" />
                {t.ctaPricing}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pains */}
      <section className="bg-background-100 py-24 md:py-32">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <div className="text-center">
            <SectionLabel label={t.painsLabel} center />
            <h2 className="font-heading text-2xl md:text-4xl font-semibold text-secondary-900 leading-tight">{t.painsTitle}</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {t.pains.map((p) => (
              <article key={p.title} className="bg-background-50 rounded-xl border border-background-200 p-7">
                <div className="w-12 h-12 rounded-lg bg-secondary-100 text-secondary-800 flex items-center justify-center">
                  <i className={`${p.icon} text-2xl`} />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-secondary-900 leading-snug">{p.title}</h3>
                <p className="mt-3 text-[13px] text-foreground-700 leading-relaxed">{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-secondary-900 py-24 md:py-32">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <SectionLabel label={t.whyLabel} light />
            <h2 className="font-heading text-2xl md:text-4xl font-semibold text-background-50 leading-tight">{t.whyTitle}</h2>
            <div className="mt-8 space-y-4">
              {t.whyBody.map((para) => (
                <p key={para} className="text-sm md:text-base text-background-100/90 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-background-50 p-8 md:p-10">
              <div className="font-eng-label text-[10px] text-secondary-700">{t.whyFigureLabel}</div>
              <dl className="mt-4 space-y-3">
                {t.whyFigures.map((f) => (
                  <div key={f.age} className="flex items-baseline flex-wrap gap-x-3 gap-y-1">
                    <dt className="w-16 shrink-0 text-sm font-semibold text-foreground-800">{f.age}</dt>
                    <dd className="flex items-baseline gap-2">
                      <span className="font-heading text-4xl md:text-5xl font-semibold text-secondary-900">{f.value}</span>
                      <span className="text-sm text-foreground-700">{t.whyFigureUnit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 pt-5 border-t border-background-200 text-[11px] text-foreground-500 leading-relaxed">{t.whyFootnote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-background-50 py-24 md:py-32">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10">
          <div className="text-center">
            <SectionLabel label={t.servicesLabel} center />
            <h2 className="font-heading text-2xl md:text-4xl font-semibold text-secondary-900 leading-tight">{t.servicesTitle}</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.map((s, i) => (
              <article key={s.title} className="relative rounded-xl border border-background-200 bg-background-50 p-7 hover:border-primary-400 transition">
                <div className="absolute top-0 left-8 right-8 h-1 rounded-b-full bg-secondary-500" />
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-lg bg-primary-100 text-primary-800 flex items-center justify-center">
                    <i className={`${s.icon} text-2xl`} />
                  </div>
                  <span className="font-eng-label text-[10px] text-foreground-500">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-secondary-900 leading-snug">{s.title}</h3>
                <p className="mt-3 text-[13px] text-foreground-700 leading-relaxed">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="bg-background-100 py-24 md:py-32">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="text-center">
            <SectionLabel label={t.strengthsLabel} center />
            <h2 className="font-heading text-2xl md:text-4xl font-semibold text-secondary-900 leading-tight">{t.strengthsTitle}</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {t.strengths.map((s) => (
              <article key={s.title} className="flex gap-5 bg-background-50 rounded-xl border border-background-200 p-7 md:p-8">
                <div className="w-14 h-14 rounded-lg bg-secondary-900 text-background-50 flex items-center justify-center flex-shrink-0">
                  <i className={`${s.icon} text-2xl`} />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-secondary-900 leading-snug">{s.title}</h3>
                  <p className="mt-3 text-[13px] text-foreground-700 leading-relaxed">{s.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-background-50 py-24 md:py-32 scroll-mt-24">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="text-center">
            <SectionLabel label={t.pricingLabel} center />
            <h2 className="font-heading text-2xl md:text-4xl font-semibold text-secondary-900 leading-tight">{t.pricingTitle}</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {t.plans.map((p) => (
              <article key={p.name} className="rounded-2xl border border-background-200 bg-background-50 p-8 md:p-10 flex flex-col">
                <div className="font-heading text-xl font-semibold text-secondary-900">{p.name}</div>
                <div className="mt-5 flex items-baseline flex-wrap gap-x-1.5">
                  <span className="font-heading text-4xl md:text-5xl font-semibold text-secondary-900">{p.price}</span>
                  {p.unit && <span className="text-sm text-foreground-700">{p.unit}</span>}
                </div>
                <div className="mt-2 text-xs text-foreground-500">{p.note}</div>
                <p className="mt-6 pt-6 border-t border-background-200 text-sm text-foreground-700 leading-relaxed">{p.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation form */}
      <section id="consult" className="bg-background-100 py-24 md:py-32 scroll-mt-24">
        <div className="max-w-[1300px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <SectionLabel label={t.formLabel} />
            <h2 className="font-heading text-[26px] sm:text-2xl md:text-4xl font-semibold text-secondary-900 leading-tight">{t.formTitle}</h2>
            <p className="mt-6 text-sm md:text-base text-foreground-700 leading-relaxed">{t.formLead}</p>
            <ul className="mt-8 space-y-3 text-sm text-foreground-800">
              {[
                { icon: "ri-time-line", text: isEn ? "30 minutes, online" : "30分・オンライン" },
                { icon: "ri-translate-2", text: isEn ? "English or Japanese" : "日本語・英語どちらでも" },
                { icon: "ri-gift-line", text: isEn ? "Free of charge" : "無料" },
              ].map((item) => (
                <li key={item.text} className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-md bg-primary-100 text-primary-700 flex items-center justify-center">
                    <i className={`${item.icon} text-lg`} />
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} id="prosku-consult-form" className="rounded-2xl bg-background-50 border border-background-200 p-6 md:p-10">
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
                  <span className="block text-xs font-medium text-foreground-700 mb-2">
                    {f.name} <span className="text-accent-600">*</span>
                  </span>
                  <input type="text" name="name" required maxLength={100} className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-foreground-700 mb-2">
                    {f.facility} <span className="text-accent-600">*</span>
                  </span>
                  <input type="text" name="facility" required maxLength={120} className={inputClass} />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-foreground-700 mb-2">
                    {f.email} <span className="text-accent-600">*</span>
                  </span>
                  <input type="email" name="email" required maxLength={120} className={inputClass} placeholder="you@example.com" />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-foreground-700 mb-2">{f.phone}</span>
                  <input type="tel" name="phone" maxLength={30} className={inputClass} />
                </label>
              </div>

              <fieldset className="mt-5">
                <legend className="block text-xs font-medium text-foreground-700 mb-2">{f.language}</legend>
                <div className="flex gap-6">
                  {[f.languageJa, f.languageEn].map((label, i) => (
                    <label key={label} className="flex items-center gap-2 text-sm text-foreground-800 cursor-pointer">
                      <input
                        type="radio"
                        name="consult_language"
                        value={i === 0 ? "日本語" : "English"}
                        defaultChecked={isEn ? i === 1 : i === 0}
                        key={`${lang}-${i}`}
                        className="w-4 h-4 accent-primary-600 cursor-pointer"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mt-5">
                <legend className="block text-xs font-medium text-foreground-700 mb-2">{f.topics}</legend>
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                  {f.topicOptions.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 text-sm text-foreground-800 cursor-pointer">
                      <input type="checkbox" name="topics" value={opt} className="w-4 h-4 accent-primary-600 cursor-pointer" />
                      {opt}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="block mt-5">
                <span className="block text-xs font-medium text-foreground-700 mb-2">{f.message}</span>
                <textarea
                  name="message"
                  maxLength={1000}
                  rows={5}
                  className="w-full px-4 py-3 rounded-md border border-background-300 bg-background-50 text-sm text-foreground-900 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 resize-none"
                  placeholder={f.messagePlaceholder}
                />
              </label>

              <label className="flex items-start gap-3 mt-5 cursor-pointer">
                <input type="checkbox" name="agree" required value="agreed" className="mt-1 w-4 h-4 accent-primary-600 cursor-pointer" />
                <span className="text-xs text-foreground-700 leading-relaxed">
                  {f.agreePrefix}
                  <Link to="/terms" className="text-primary-700 underline cursor-pointer">{f.terms}</Link>
                  {f.and}
                  <Link to="/privacy" className="text-primary-700 underline cursor-pointer">{f.privacy}</Link>
                  {f.agreeSuffix}
                </span>
              </label>

              {status === "success" && (
                <div className="mt-5 p-4 rounded-md bg-primary-100 border border-primary-300 flex items-start gap-3">
                  <i className="ri-check-double-line text-xl text-primary-700 mt-0.5" />
                  <div className="text-sm text-primary-900">
                    <div className="font-semibold">{f.success}</div>
                    <div className="text-primary-800/80 text-xs mt-1">{f.successSub}</div>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="mt-5 p-4 rounded-md bg-accent-50 border border-accent-300 flex items-start gap-3">
                  <i className="ri-error-warning-line text-xl text-accent-700 mt-0.5" />
                  <div className="text-sm text-accent-900">
                    <div className="font-semibold">{f.errorTitle}</div>
                    <div className="text-accent-800/80 text-xs mt-1">{formError}</div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`mt-8 w-full h-12 rounded-md font-semibold text-sm transition cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 ${
                  submitting ? "bg-primary-300 text-background-50 cursor-not-allowed" : "bg-primary-600 hover:bg-accent-500 text-background-50"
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
