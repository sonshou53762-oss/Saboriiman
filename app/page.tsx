import Link from "next/link";
import SlothMascot from "@/components/SlothMascot";
import { AXIS_INFO, SABORI_TYPES, ALL_TYPE_CODES } from "@/lib/types";

export default function Home() {
  return (
    <main className="relative flex-1 overflow-hidden starfield">
      {/* ===== Hero ===== */}
      <section className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pt-16 pb-20 text-center sm:pt-24">
        <div className="animate-float w-56 sm:w-72">
          <SlothMascot className="w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]" />
        </div>

        <p className="animate-fade-up delay-100 mt-8 text-sm font-medium tracking-[0.3em] text-cream-dim">
          SABORI 16 SHINDAN
        </p>
        <h1 className="animate-fade-up delay-200 mt-3 text-4xl font-black leading-tight sm:text-6xl">
          サボるのは、
          <span className="text-shimmer">才能</span>
          だ。
        </h1>
        <p className="animate-fade-up delay-300 mt-6 max-w-xl text-base leading-relaxed text-cream-dim sm:text-lg">
          がんばれない日を、責めるのはもう終わり。
          <br className="hidden sm:block" />
          16問・3分で、あなたの「サボり癖」を
          <span className="font-bold text-cream">16種類のサボり動物</span>
          で診断します。
        </p>

        <Link
          href="/quiz"
          className="btn-glow animate-fade-up delay-400 mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber to-peach px-10 py-5 text-lg font-black text-deep"
        >
          <span className="text-2xl">🦥</span>
          無料で診断をはじめる
          <span aria-hidden>→</span>
        </Link>
        <p className="animate-fade-up delay-500 mt-4 text-xs text-cream-dim">
          登録不要・3分で完了・結果はシェアできます
        </p>
      </section>

      {/* ===== 共感セクション ===== */}
      <section className="relative mx-auto max-w-3xl px-6 pb-20">
        <div className="glass rounded-3xl p-8 sm:p-10">
          <h2 className="text-center text-xl font-black sm:text-2xl">
            こんな夜、ありませんか？
          </h2>
          <ul className="mt-6 space-y-4 text-sm leading-relaxed text-cream-dim sm:text-base">
            <li className="flex gap-3">
              <span aria-hidden>🌙</span>
              予定がひとつ崩れただけで、「今日はもう全部ダメだ」と投げ出してしまう
            </li>
            <li className="flex gap-3">
              <span aria-hidden>📱</span>
              5分だけのつもりのスマホで、いつのまにか日付が変わっている
            </li>
            <li className="flex gap-3">
              <span aria-hidden>🛏️</span>
              サボったあとの罪悪感で、さらに動けなくなる
            </li>
          </ul>
          <p className="mt-8 text-center text-base font-bold leading-relaxed sm:text-lg">
            大丈夫。それは意志の弱さじゃなくて、
            <br />
            あなたの<span className="text-amber">「サボりの型」</span>
            を知らないだけかもしれません。
          </p>
        </div>
      </section>

      {/* ===== 16動物グリッド ===== */}
      <section className="relative mx-auto max-w-4xl px-6 pb-20">
        <h2 className="text-center text-xl font-black sm:text-2xl">
          16種類の<span className="text-amber">サボり動物</span>たち
        </h2>
        <p className="mt-3 text-center text-sm text-cream-dim">
          あなたはどの動物？ 答えは診断のあとで。
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ALL_TYPE_CODES.map((code) => {
            const t = SABORI_TYPES[code];
            return (
              <div
                key={code}
                className="glass flex flex-col items-center gap-1.5 rounded-2xl px-3 py-5 text-center"
              >
                <span className="text-3xl" aria-hidden>
                  {t.emoji}
                </span>
                <span className="text-xs font-bold leading-tight">{t.name}</span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-cream-dim">
                  {t.code}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== 4つの軸 ===== */}
      <section className="relative mx-auto max-w-3xl px-6 pb-20">
        <h2 className="text-center text-xl font-black sm:text-2xl">
          サボり方を読み解く<span className="text-amber">4つの軸</span>
        </h2>
        <p className="mt-3 text-center text-sm text-cream-dim">
          4文字の組み合わせ（例：PIFL）が、あなたのサボりの設計図になります。
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {AXIS_INFO.map((axis) => (
            <div key={axis.axis} className="glass rounded-3xl p-6">
              <p className="text-xs font-bold tracking-widest text-amber">
                {axis.name}
              </p>
              <p className="mt-1 text-sm font-black">{axis.question}</p>
              <div className="mt-4 space-y-3">
                {[axis.a, axis.b].map((p) => (
                  <div key={p.letter} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-black text-cream">
                      {p.letter}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-cream">
                        {p.label}
                        <span className="ml-1.5 text-[10px] font-bold text-cream-dim">
                          {p.en}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-cream-dim">
                        {p.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 使い方 ===== */}
      <section className="relative mx-auto max-w-3xl px-6 pb-20">
        <h2 className="text-center text-xl font-black sm:text-2xl">
          診断のながれ
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { step: "1", emoji: "✍️", title: "16問に答える", body: "基本は2択。迷ったら「どちらでもない」でOK。" },
            { step: "2", emoji: "🦥", title: "サボり動物が判明", body: "4つの軸から、16タイプのどれかに辿り着きます。" },
            { step: "3", emoji: "💌", title: "処方箋をもらう", body: "あなたの型に合わせた「サボり方」の処方箋つき。" },
          ].map((s) => (
            <div key={s.step} className="glass rounded-3xl p-6 text-center">
              <div className="text-3xl" aria-hidden>{s.emoji}</div>
              <div className="mt-2 text-xs font-bold tracking-widest text-amber">
                STEP {s.step}
              </div>
              <h3 className="mt-1 font-black">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-cream-dim">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/quiz"
            className="btn-glow inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber to-peach px-10 py-5 text-lg font-black text-deep"
          >
            診断をはじめる <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* ===== フッター ===== */}
      <footer className="relative border-t border-white/10 px-6 py-10 text-center text-xs text-cream-dim">
        <p className="font-bold text-cream">
          🦥 サボりーまん — 「サボる」を全肯定する習慣化アプリ（鋭意開発中）
        </p>
        <p className="mt-2">
          開発の裏側はNote連載
          <a
            href="https://note.com/gifted_walrus353"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-amber underline-offset-4 hover:underline"
          >
            「現実を動かしたい自分へ」
          </a>
          で公開中
        </p>
        <p className="mt-4 opacity-60">© 2026 Saboriman Project</p>
      </footer>
    </main>
  );
}
