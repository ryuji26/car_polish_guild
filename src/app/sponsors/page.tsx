'use client';

import { useState } from 'react';
import SponsorCard from '@/components/sponsors/SponsorCard';
import SponsorOrderAdmin from '@/components/sponsors/SponsorOrderAdmin';
import { getActiveSponsors } from '@/lib/mock-data';
import { Sponsor } from '@/lib/supabase/types';

export default function SponsorsPage() {
    const [sponsors, setSponsors] = useState<Sponsor[]>(getActiveSponsors());
    // Demo: simulate master role
    const isMaster = true;
    // Demo: simulate sponsor owner (sp1)
    const currentUserId = 'sp1';

    const handleReorder = (newOrder: Sponsor[]) => {
        setSponsors(newOrder);
    };

    const handleEdit = (id: string) => {
        alert(`広告 ${id} の編集モーダルを表示（デモ）`);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold mb-2" style={{
                    fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                    color: 'var(--guild-brass)',
                    textShadow: '0 0 15px rgba(196, 147, 63, 0.3)',
                }}>
                    🏢 協賛企業
                </h1>
                <p className="text-sm" style={{ color: 'var(--guild-stone)' }}>
                    研磨ギルドの活動を支える協賛パートナー企業の一覧です。
                </p>
                <div className="mt-2" style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, var(--guild-brass), transparent)',
                }} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                    {/* Plan description */}
                    <div className="parchment-card p-4">
                        <h3
                            className="text-sm font-bold mb-3 flex items-center gap-2"
                            style={{
                                color: 'var(--guild-brass)',
                                fontFamily: "'Cinzel', serif",
                            }}
                        >
                            📋 協賛プラン
                        </h3>
                        <div className="flex flex-col gap-3">
                            {[
                                {
                                    plan: 'Gold',
                                    icon: '🥇',
                                    badge: 'badge-gold',
                                    features: ['最大サイズ広告枠', '優先掲載', 'ギルドホールにも表示'],
                                },
                                {
                                    plan: 'Silver',
                                    icon: '🥈',
                                    badge: 'badge-silver',
                                    features: ['標準サイズ広告枠', '通常掲載'],
                                },
                                {
                                    plan: 'Bronze',
                                    icon: '🥉',
                                    badge: 'badge-bronze',
                                    features: ['コンパクト広告枠', 'テキスト掲載'],
                                },
                            ].map(({ plan, icon, badge, features }) => (
                                <div
                                    key={plan}
                                    className="p-3 rounded"
                                    style={{
                                        background: 'rgba(26, 15, 10, 0.5)',
                                        border: '1px solid var(--guild-iron)',
                                    }}
                                >
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className={`${badge} px-2 py-0.5 rounded text-xs font-bold`}>
                                            {icon} {plan}
                                        </span>
                                    </div>
                                    <ul className="text-xs m-0 pl-4" style={{ color: 'var(--guild-stone)' }}>
                                        {features.map((f, i) => (
                                            <li key={i} className="mb-0.5">{f}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sponsor count */}
                    <div className="parchment-card p-4">
                        <div className="flex items-center justify-between text-sm">
                            <span style={{ color: 'var(--guild-stone)' }}>協賛企業数</span>
                            <span style={{
                                color: 'var(--guild-brass)',
                                fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                                fontWeight: 'bold',
                            }}>
                                {sponsors.length} 社
                            </span>
                        </div>
                    </div>

                    {/* Admin panel */}
                    {isMaster && (
                        <SponsorOrderAdmin
                            sponsors={sponsors}
                            onReorder={handleReorder}
                        />
                    )}
                </div>

                {/* Main - Sponsor Cards */}
                <div className="lg:col-span-3">
                    {sponsors.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {sponsors.map(sponsor => (
                                <SponsorCard
                                    key={sponsor.id}
                                    sponsor={sponsor}
                                    isOwner={sponsor.user_id === currentUserId}
                                    onEdit={handleEdit}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="parchment-card p-12 text-center">
                            <div className="text-4xl mb-3">🏢</div>
                            <p className="text-base mb-1" style={{ color: 'var(--guild-parchment)' }}>
                                現在、協賛企業はありません
                            </p>
                            <p className="text-sm" style={{ color: 'var(--guild-stone)' }}>
                                協賛にご興味のある企業様はお問い合わせください。
                            </p>
                        </div>
                    )}

                    {/* CTA Banner */}
                    <div
                        className="mt-8 parchment-card p-6 text-center"
                        style={{
                            borderColor: 'var(--guild-brass)',
                            background: 'linear-gradient(135deg, rgba(196, 147, 63, 0.08), rgba(45, 27, 14, 0.95), rgba(196, 147, 63, 0.08))',
                        }}
                    >
                        <h3
                            className="text-lg font-bold mb-2"
                            style={{
                                color: 'var(--guild-brass)',
                                fontFamily: "'Cinzel', serif",
                                textShadow: '0 0 10px rgba(196, 147, 63, 0.3)',
                            }}
                        >
                            ⚒️ 協賛パートナー募集中
                        </h3>
                        <p className="text-sm mb-4" style={{ color: 'var(--guild-stone)' }}>
                            研磨ギルドの活動にご賛同いただける企業様を募集しております。
                            <br />
                            広告掲載で、全国の研磨職人にリーチできます。
                        </p>
                        <button className="guild-btn text-sm">
                            📩 お問い合わせ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
