'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Demo mode - no actual auth
        alert('デモモードのため、ログイン機能は無効です。\nSupabaseを接続すると有効になります。');
    };

    return (
        <div className="max-w-md mx-auto px-4 py-16">
            <div className="parchment-card rivet-corners p-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="text-5xl mb-3">⚒️</div>
                    <h1 className="text-2xl font-bold mb-1" style={{
                        fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                        color: 'var(--guild-brass)',
                        textShadow: '0 0 15px rgba(196, 147, 63, 0.3)',
                    }}>
                        {isSignUp ? 'ギルド入会' : 'ギルドログイン'}
                    </h1>
                    <p className="text-sm" style={{ color: 'var(--guild-stone)' }}>
                        {isSignUp ? '新しい職人として登録' : '鍛冶場への入室'}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-xs mb-2 uppercase tracking-wider" style={{ color: 'var(--guild-stone)' }}>
                            📧 メールアドレス
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="hunter@guild.com"
                            className="guild-input"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-xs mb-2 uppercase tracking-wider" style={{ color: 'var(--guild-stone)' }}>
                            🔒 パスワード
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="guild-input"
                            required
                        />
                    </div>

                    {isSignUp && (
                        <div>
                            <label className="block text-xs mb-2 uppercase tracking-wider" style={{ color: 'var(--guild-stone)' }}>
                                ⚔ ハンター名
                            </label>
                            <input
                                type="text"
                                placeholder="あなたの二つ名"
                                className="guild-input"
                            />
                        </div>
                    )}

                    <button type="submit" className="guild-btn w-full">
                        {isSignUp ? '🛡️ 入会する' : '🔑 ログイン'}
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 my-6">
                    <div className="flex-1" style={{ height: 1, background: 'var(--guild-iron)' }} />
                    <span className="text-xs" style={{ color: 'var(--guild-stone)' }}>or</span>
                    <div className="flex-1" style={{ height: 1, background: 'var(--guild-iron)' }} />
                </div>

                {/* Toggle */}
                <div className="text-center">
                    <button
                        onClick={() => setIsSignUp(!isSignUp)}
                        className="text-sm cursor-pointer bg-transparent border-none transition-colors duration-200"
                        style={{ color: 'var(--guild-ember)' }}
                    >
                        {isSignUp
                            ? '既にアカウントをお持ちの方はこちら'
                            : '新規登録はこちら'
                        }
                    </button>
                </div>

                {/* Back link */}
                <div className="text-center mt-6">
                    <Link href="/" className="text-xs no-underline" style={{ color: 'var(--guild-stone)' }}>
                        ← ギルドホールに戻る
                    </Link>
                </div>
            </div>

            {/* Demo notice */}
            <div className="mt-6 parchment-card p-4 text-center">
                <p className="text-xs m-0" style={{ color: 'var(--guild-stone)' }}>
                    ⚠ 現在デモモードで動作しています。<br />
                    Supabaseの接続情報を<code style={{ color: 'var(--guild-ember)' }}>.env.local</code>に設定してください。
                </p>
            </div>
        </div>
    );
}
