'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero Section */}
      <section className="text-center py-12 mb-12 relative">
        {/* Decorative background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10" style={{
            background: 'radial-gradient(circle, var(--guild-ember), transparent 70%)',
          }} />
        </div>

        <div className="relative">
          <div className="text-6xl mb-4">⚒️</div>
          <h1 className="text-4xl sm:text-5xl font-black mb-4" style={{
            fontFamily: "var(--font-cinzel), 'Cinzel', serif",
            color: 'var(--guild-brass)',
            textShadow: '0 0 20px rgba(196, 147, 63, 0.4), 0 0 40px rgba(196, 147, 63, 0.1)',
            lineHeight: 1.3,
          }}>
            研磨ギルド
          </h1>
          <p className="text-2xl sm:text-3xl mb-2" style={{
            fontFamily: "var(--font-cinzel), 'Cinzel', serif",
            color: 'var(--guild-ember)',
            textShadow: '0 0 15px rgba(232, 115, 26, 0.3)',
          }}>
            「鏡面への道」
          </p>
          <p className="text-base mt-6 max-w-lg mx-auto leading-relaxed" style={{
            color: 'var(--guild-stone)',
          }}>
            研磨職人たちの技術を可視化し、<br />
            依頼と交流の場を提供するギルドへようこそ。
          </p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 my-8">
            <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, transparent, var(--guild-brass))' }} />
            <span style={{ color: 'var(--guild-brass)', fontSize: 12 }}>◆</span>
            <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg, var(--guild-brass), transparent)' }} />
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          {
            icon: '📜',
            title: 'ギルドカード',
            desc: '職人のスキルをレーダーチャートで可視化。魔法陣のような意匠のチャートで、あなたの実力を証明せよ。',
            href: '/guild-card',
            accent: 'var(--guild-brass)',
          },
          {
            icon: '📋',
            title: 'クエストボード',
            desc: 'ヘルプ募集、イベント、技術相談、雑談…。ギルドの掲示板で依頼や情報交換を。',
            href: '/quest-board',
            accent: 'var(--guild-ember)',
          },
          {
            icon: '👥',
            title: 'ハンター名簿',
            desc: 'ギルドに所属する職人たちを検索。定休日フィルターで、今日協力してくれる仲間を探せ。',
            href: '/hunters',
            accent: 'var(--guild-silver)',
          },
        ].map((card, i) => (
          <Link key={i} href={card.href} className="no-underline group">
            <div className="parchment-card p-6 h-full transition-all duration-300"
              style={{ borderColor: 'var(--guild-iron)' }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = card.accent;
                el.style.boxShadow = `0 0 25px ${card.accent}22`;
                el.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = 'var(--guild-iron)';
                el.style.boxShadow = 'none';
                el.style.transform = 'translateY(0)';
              }}
            >
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3 className="text-lg font-bold mb-2" style={{
                fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                color: card.accent,
              }}>
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed m-0" style={{ color: 'var(--guild-stone)' }}>
                {card.desc}
              </p>
              <div className="mt-4 text-xs flex items-center gap-1" style={{ color: card.accent }}>
                <span>入室する</span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Guild Stats */}
      <section className="parchment-card p-8 mb-12">
        <h2 className="text-center text-lg font-semibold mb-6" style={{
          fontFamily: "var(--font-cinzel), 'Cinzel', serif",
          color: 'var(--guild-brass)',
          letterSpacing: '3px',
        }}>
          ⚔ GUILD STATUS ⚔
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { label: '登録職人', value: '5', icon: '👤' },
            { label: 'クエスト', value: '5', icon: '📋' },
            { label: '検定官', value: '1', icon: '⚖️' },
            { label: 'ギルドランク', value: 'A', icon: '🏆' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-3xl font-bold" style={{
                fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                color: 'var(--guild-brass)',
                textShadow: '0 0 10px rgba(196, 147, 63, 0.3)',
              }}>
                {stat.value}
              </div>
              <div className="text-xs mt-1" style={{ color: 'var(--guild-stone)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lore Text */}
      <section className="text-center pb-8">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, transparent, var(--guild-iron))' }} />
          <span style={{ color: 'var(--guild-iron)', fontSize: 10 }}>◆</span>
          <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, var(--guild-iron), transparent)' }} />
        </div>
        <p className="text-sm italic max-w-md mx-auto leading-relaxed" style={{
          color: 'var(--guild-stone)',
        }}>
          「鏡のごとき面を出すには、百の研ぎと千の磨きが要る。<br />
          されど、その一面に映る世界は、他の何物にも代えがたし。」<br />
          <span className="text-xs mt-2 inline-block" style={{ color: 'var(--guild-iron)' }}>
            — 初代ギルドマスターの言葉
          </span>
        </p>
      </section>
    </div>
  );
}
