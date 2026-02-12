'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
    { href: '/', label: 'ギルドホール', icon: '🏠' },
    { href: '/guild-card', label: 'ギルドカード', icon: '📜' },
    { href: '/quest-board', label: 'クエストボード', icon: '📋' },
    { href: '/hunters', label: 'ハンター名簿', icon: '👥' },
    { href: '/sponsors', label: '協賛企業', icon: '🏢' },
];

export default function GuildHeader() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50" style={{
            background: 'linear-gradient(180deg, rgba(45, 27, 14, 0.98), rgba(26, 15, 10, 0.95))',
            borderBottom: '2px solid var(--guild-iron)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        }}>
            {/* Top metal trim */}
            <div style={{
                height: '3px',
                background: 'linear-gradient(90deg, transparent, var(--guild-brass), var(--guild-ember), var(--guild-brass), transparent)',
            }} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo / Guild Name */}
                    <Link href="/" className="flex items-center gap-3 no-underline group">
                        <span className="text-3xl" role="img" aria-label="anvil">⚒️</span>
                        <div>
                            <h1 className="text-lg sm:text-xl font-bold m-0 leading-tight" style={{
                                fontFamily: "'Cinzel', serif",
                                color: 'var(--guild-brass)',
                                textShadow: '0 0 10px rgba(196, 147, 63, 0.3)',
                            }}>
                                研磨ギルド
                            </h1>
                            <p className="text-xs m-0 tracking-widest" style={{
                                color: 'var(--guild-stone)',
                                fontFamily: "'Cinzel', serif",
                            }}>
                                鏡面への道
                            </p>
                        </div>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navItems.map(item => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="px-4 py-2 rounded-sm no-underline text-sm flex items-center gap-2 transition-all duration-300"
                                    style={{
                                        fontFamily: "'Noto Sans JP', sans-serif",
                                        color: isActive ? 'var(--guild-brass)' : 'var(--guild-parchment)',
                                        background: isActive ? 'rgba(196, 147, 63, 0.1)' : 'transparent',
                                        borderBottom: isActive ? '2px solid var(--guild-brass)' : '2px solid transparent',
                                        textShadow: isActive ? '0 0 8px rgba(196, 147, 63, 0.3)' : 'none',
                                    }}
                                >
                                    <span>{item.icon}</span>
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Login button */}
                    <Link href="/login" className="guild-btn text-xs no-underline">
                        🔑 ログイン
                    </Link>
                </div>

                {/* Mobile nav */}
                <nav className="md:hidden flex overflow-x-auto pb-2 gap-1 -mx-2 px-2" style={{
                    scrollbarWidth: 'none',
                }}>
                    {navItems.map(item => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="px-3 py-1.5 rounded-sm no-underline text-xs whitespace-nowrap flex items-center gap-1.5 transition-all duration-300"
                                style={{
                                    color: isActive ? 'var(--guild-brass)' : 'var(--guild-parchment)',
                                    background: isActive ? 'rgba(196, 147, 63, 0.1)' : 'transparent',
                                    border: `1px solid ${isActive ? 'var(--guild-brass)' : 'var(--guild-iron)'}`,
                                }}
                            >
                                <span>{item.icon}</span>
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom metal trim */}
            <div style={{
                height: '1px',
                background: 'linear-gradient(90deg, transparent, var(--guild-iron), transparent)',
            }} />
        </header>
    );
}
