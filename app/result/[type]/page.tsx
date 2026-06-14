import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ShareButtons from "@/components/ShareButtons";
import ZenNotice from "@/components/ZenNotice";
import { ALL_TYPE_CODES, AXIS_INFO, SABORI_TYPES, isTypeCode } from "@/lib/types";

interface Props {
  params: Promise<{ type: string }>;
}

export function generateStaticParams() {
  return ALL_TYPE_CODES.map((type) => ({ type }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { type } = await params;
  const code = type.toUpperCase();
  if (!isTypeCode(code)) return {};
  const t = SABORI_TYPES[code];
  const title = `${t.name}（${t.code}）${t.emoji}｜さぼり16診断`;
  const description = `「${t.catchphrase}」— あなたのサボり癖は ${t.animal} タイプでした。`;
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ResultPage({ params }: Props) {
  const { type } = await params;
  const code = type.toUpperCase();
  if (!isTypeCode(code)) notFound();
  const t = SABORI_TYPES[code];

  return (
    <main className="relative flex-1 starfield">
      <div className="mx-auto max-w-2xl px-6 py-14">
        {/* ===== 結果ヒーロー ===== */}
        <div className="animate-pop text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-cream-dim">
            あなたのサボり動物は……
          </p>
          <div
            className="animate-float mx-auto mt-6 flex h-40 w-40 items-center justify-center rounded-full text-8xl"
            style={{
              background: `radial-gradient(circle at 35% 30%, ${t.accent}33, transparent 70%)`,
              boxShadow: `0 0 80px -10px ${t.accent}66`,
            }}
            aria-hidden
          >
            {t.emoji}
          </div>
          <p
            className="mt-6 text-sm font-black tracking-[0.35em]"
            style={{ color: t.accent }}
          >
            {t.code}
          </p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl" style={{ color: t.accent }}>
            {t.name}
          </h1>
          <p className="mt-3 text-lg font-bold text-cream">
            「{t.catchphrase}」
          </p>
          <Suspense fallback={null}>
            <ZenNotice />
          </Suspense>
        </div>

        {/* ===== 4軸の内訳（4文字の種明かし） ===== */}
        <section className="glass animate-fade-up delay-100 mt-10 rounded-3xl p-7 sm:p-9">
          <h2 className="text-sm font-black tracking-widest text-amber">
            「{code}」— あなたの4文字の意味
          </h2>
          <div className="mt-5 space-y-4">
            {AXIS_INFO.map((axis, i) => {
              const mine = axis.a.letter === code[i] ? axis.a : axis.b;
              const other = axis.a.letter === code[i] ? axis.b : axis.a;
              return (
                <div key={axis.axis} className="flex gap-4 rounded-2xl bg-white/5 p-4">
                  <div className="flex flex-col items-center self-center">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-black"
                      style={{ background: `${t.accent}26`, color: t.accent }}
                    >
                      {mine.letter}
                    </span>
                    <span className="mt-1 text-[10px] font-bold text-cream-dim">
                      {mine.en}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-[11px] font-bold text-cream-dim">
                      {axis.name} — {axis.question}
                    </p>
                    <p className="mt-1 text-sm font-black text-cream">{mine.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-cream-dim">
                      {mine.description}
                    </p>
                    <p className="mt-1.5 text-[10px] text-cream-dim/70">
                      ⇄ 反対側は {other.letter}（{other.en}）{other.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===== 解説 ===== */}
        <section className="glass animate-fade-up delay-200 mt-8 rounded-3xl p-7 sm:p-9">
          <h2 className="text-sm font-black tracking-widest text-amber">
            あなたのサボり癖
          </h2>
          <p className="mt-4 leading-relaxed text-cream">{t.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {t.traits.map((trait) => (
              <li
                key={trait}
                className="rounded-full px-3 py-1 text-xs font-bold"
                style={{ background: `${t.accent}22`, color: t.accent }}
              >
                #{trait}
              </li>
            ))}
          </ul>
        </section>

        {/* ===== AIの処方箋 ===== */}
        <section className="glass animate-fade-up delay-300 mt-6 rounded-3xl p-7 sm:p-9">
          <h2 className="text-sm font-black tracking-widest text-amber">
            AIからのサボり処方箋 — 今日の気力に合わせてどうぞ
          </h2>
          <div className="mt-5 space-y-4">
            {[
              { rank: "松", power: "気力30%", body: t.prescription.matsu, color: "#8ad1a8" },
              { rank: "竹", power: "気力10%", body: t.prescription.take, color: "#f5b860" },
              { rank: "梅", power: "気力0%", body: t.prescription.ume, color: "#f49d7b" },
            ].map((p) => (
              <div key={p.rank} className="flex gap-4 rounded-2xl bg-white/5 p-4">
                <div className="flex flex-col items-center">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-black"
                    style={{ background: `${p.color}26`, color: p.color }}
                  >
                    {p.rank}
                  </span>
                  <span className="mt-1 text-[10px] font-bold text-cream-dim">
                    {p.power}
                  </span>
                </div>
                <p className="flex-1 self-center text-sm leading-relaxed text-cream">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-right text-[11px] text-cream-dim">
            ※ どれかひとつできたら、今日は合格です。
          </p>
        </section>

        {/* ===== 相性 ===== */}
        <section className="glass animate-fade-up delay-400 mt-6 rounded-3xl p-7 sm:p-9">
          <h2 className="text-sm font-black tracking-widest text-amber">
            一緒にサボると心地いい仲間
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {t.buddies.map((b) => {
              const buddy = SABORI_TYPES[b];
              return (
                <Link
                  key={b}
                  href={`/result/${b}`}
                  className="option-card glass flex items-center gap-3 rounded-2xl px-4 py-3"
                >
                  <span className="text-2xl" aria-hidden>
                    {buddy.emoji}
                  </span>
                  <span className="text-xs font-bold leading-tight">{buddy.name}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ===== シェア ===== */}
        <div className="animate-fade-up delay-500 mt-10">
          <p className="mb-4 text-center text-sm font-bold text-cream">
            あなたのサボり動物、誰かに自慢しませんか？
          </p>
          <ShareButtons type={t} />
        </div>

        {/* ===== アプリ予告 ===== */}
        <section
          className="animate-fade-up delay-500 mt-12 rounded-3xl p-7 text-center sm:p-9"
          style={{
            background: `linear-gradient(135deg, ${t.accent}1f, rgba(255,255,255,0.04))`,
            border: `1px solid ${t.accent}44`,
          }}
        >
          <p className="text-2xl" aria-hidden>🦥</p>
          <h2 className="mt-2 text-lg font-black">
            この処方箋を、毎晩あなた専用に。
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cream-dim">
            「サボる」を全肯定する習慣化アプリ
            <span className="font-bold text-cream">『サボりーまん』</span>
            、鋭意開発中。
            <br />
            開発の裏側は
            <a
              href="https://note.com/gifted_walrus353"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-amber underline-offset-4 hover:underline"
            >
              Note連載
            </a>
            で公開しています。
          </p>
          <div className="mt-5 flex flex-col items-center gap-3">
            <Link
              href="/quiz"
              className="text-sm font-bold text-cream-dim underline-offset-4 hover:text-cream hover:underline"
            >
              もう一度診断する
            </Link>
            <Link
              href="/"
              className="text-sm font-bold text-cream-dim underline-offset-4 hover:text-cream hover:underline"
            >
              トップにもどる
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
