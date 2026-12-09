import React, { useMemo, useState } from 'react';
import { ClipboardList, Lightbulb, HeartHandshake, ExternalLink, Share2, Check } from 'lucide-react';

const FORM_ID = '1FAIpQLScbpdOLsn0HllvwWT9sbznHmTOm2dmYK1lXKbwuFYvzUFkTww';
const FORM_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform`;
const EMBED_URL = `${FORM_URL}?embedded=true`;

const STEPS = [
  { icon: ClipboardList, title: 'بيانات التلميذ والأسرة', text: 'الاسم والصف والوالدان والسكن' },
  { icon: Lightbulb, title: 'خبراتكم ومبادراتكم', text: 'ما يمكنكم تقديمه لمدرستنا' },
  { icon: HeartHandshake, title: 'دعم الصندوق', text: 'مساهمة اختيارية بحسب الاستطاعة' },
];

export function ParentFormSection() {
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  // شرارات متلألئة خفيفة
  const sparks = useMemo(
    () =>
      Array.from({ length: 18 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        dur: 4 + Math.random() * 6,
        delay: -Math.random() * 8,
      })),
    []
  );

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const share = async () => {
    const data = { title: 'استمارة أولياء الأمور - مدرسة الود الأساسية', url: window.location.href.split('#')[0] + '#parents-form-section' };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* ألغى المستخدم */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(data.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="parents-form-section"
      aria-label="استمارة أولياء الأمور"
      className="relative isolate scroll-mt-24 overflow-hidden rounded-[2rem] border border-rose-900/50 bg-slate-950 px-4 py-10 sm:px-8 sm:py-14"
    >
      {/* شفق خمري وذهبي */}
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#4c0519,#020617_70%)]" />
        <i className="aurora-blob -top-24 -right-24 h-80 w-80 bg-rose-600" />
        <i className="aurora-blob -bottom-24 -left-24 h-96 w-96 bg-amber-500/70 [animation-delay:-8s]" />
        <i className="aurora-blob top-1/3 left-1/3 h-64 w-64 bg-violet-600/50 [animation-delay:-14s]" />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {sparks.map((s, i) => (
          <b
            key={i}
            className="spark"
            style={{ left: `${s.left}%`, top: `${s.top}%`, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-4xl">
        {/* العنوان */}
        <div className="mb-8 text-center">
          <div className="crest-ring mx-auto mb-5 h-20 w-20">
            <span className="crest-core font-extrabold text-xl">الود</span>
          </div>
          <h2 className="text-shine font-amiri text-3xl font-bold leading-snug sm:text-5xl">
            استمارة أولياء الأمور
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-rose-100/80 sm:text-base">
            شاركونا بياناتكم وخبراتكم لنبني معاً بيئة تعليمية أجمل، عبر صندوق مجلس الآباء والمدرسين.
          </p>
        </div>

        {/* الأقسام */}
        <div className="glass-card mb-5 grid grid-cols-1 gap-3 p-3 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              tabIndex={0}
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-amber-400/60 hover:bg-amber-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 sm:flex-col sm:text-center"
            >
              <Icon className="h-7 w-7 shrink-0 text-amber-300 transition group-hover:scale-110" strokeWidth={1.6} />
              <div>
                <strong className="block text-sm font-bold text-white">{title}</strong>
                <small className="text-xs leading-snug text-rose-100/70">{text}</small>
              </div>
            </div>
          ))}
        </div>

        {/* بطاقة الاستمارة */}
        <div className="glass-card p-2 sm:p-4" onPointerMove={onPointerMove}>
          <div className="relative min-h-[480px] overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(255,255,255,.35),0_12px_40px_rgba(0,0,0,.45)]">
            {!loaded && (
              <div className="absolute inset-0 grid place-content-center gap-3 bg-rose-50 text-center text-rose-900">
                <div className="mx-auto h-11 w-11 animate-spin rounded-full border-4 border-rose-200 border-t-rose-700" />
                <span className="text-sm font-semibold">جارٍ تحميل الاستمارة…</span>
              </div>
            )}
            <iframe
              title="استمارة أولياء الأمور - مدرسة الود الأساسية"
              src={EMBED_URL}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              className="relative block h-[1900px] w-full border-0 sm:h-[1650px]"
            />
          </div>
        </div>

        {/* الأزرار */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-3 text-sm font-bold text-rose-950 shadow-lg shadow-amber-900/40 transition hover:-translate-y-0.5 hover:shadow-amber-500/40 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            <ExternalLink className="h-4 w-4" />
            فتح الاستمارة في صفحة كاملة
          </a>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-rose-500/20 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Share2 className="h-4 w-4" />}
            {copied ? 'تم نسخ الرابط' : 'مشاركة الرابط'}
          </button>
        </div>
      </div>
    </section>
  );
}
