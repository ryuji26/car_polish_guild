'use client';

import { Sponsor } from '@/lib/supabase/types';

const planConfig = {
    gold: { label: '🥇 Gold', badge: 'badge-gold', glow: 'rgba(255, 215, 0, 0.15)' },
    silver: { label: '🥈 Silver', badge: 'badge-silver', glow: 'rgba(192, 192, 192, 0.1)' },
    bronze: { label: '🥉 Bronze', badge: 'badge-bronze', glow: 'rgba(205, 127, 50, 0.1)' },
};

interface SponsorCardProps {
    sponsor: Sponsor;
    isOwner?: boolean;
    onEdit?: (id: string) => void;
}

export default function SponsorCard({ sponsor, isOwner = false, onEdit }: SponsorCardProps) {
    const plan = planConfig[sponsor.plan];

    return (
        <div
            className="sponsor-card parchment-card rivet-corners p-0 overflow-hidden"
            style={{
                boxShadow: `0 4px 15px rgba(0, 0, 0, 0.3), 0 0 20px ${plan.glow}`,
            }}
        >
            {/* Ad banner area */}
            <div
                style={{
                    height: '160px',
                    background: `linear-gradient(135deg, rgba(45, 27, 14, 0.9), rgba(61, 40, 21, 0.8))`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderBottom: '1px solid var(--guild-iron)',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Decorative background pattern */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.05,
                    background: `repeating-linear-gradient(45deg, transparent, transparent 10px, var(--guild-brass) 10px, var(--guild-brass) 11px)`,
                }} />
                {sponsor.ad_image_url ? (
                    <img
                        src={sponsor.ad_image_url}
                        alt={`${sponsor.company_name} 広告`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                ) : (
                    <div className="text-center" style={{ position: 'relative', zIndex: 1 }}>
                        <div className="text-4xl mb-2">🏢</div>
                        <p className="text-xs" style={{ color: 'var(--guild-stone)' }}>
                            広告バナー枠
                        </p>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5">
                {/* Header: company name + plan badge */}
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                        {/* Logo placeholder */}
                        <div
                            style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '6px',
                                border: '1px solid var(--guild-iron)',
                                background: 'rgba(26, 15, 10, 0.8)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '20px',
                                flexShrink: 0,
                            }}
                        >
                            {sponsor.logo_url ? (
                                <img
                                    src={sponsor.logo_url}
                                    alt={sponsor.company_name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '5px' }}
                                />
                            ) : (
                                '🏭'
                            )}
                        </div>
                        <h3
                            className="text-base font-bold m-0 leading-snug"
                            style={{
                                color: 'var(--guild-parchment)',
                                fontFamily: "'Noto Sans JP', sans-serif",
                            }}
                        >
                            {sponsor.company_name}
                        </h3>
                    </div>
                    <span
                        className={`${plan.badge} px-2 py-0.5 rounded text-xs font-bold whitespace-nowrap`}
                        style={{ fontFamily: "'Cinzel', serif" }}
                    >
                        {plan.label}
                    </span>
                </div>

                {/* Description */}
                <p
                    className="text-sm mb-4 leading-relaxed"
                    style={{ color: 'var(--guild-stone)' }}
                >
                    {sponsor.description}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-wrap">
                    {sponsor.website_url && (
                        <a
                            href={sponsor.website_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="guild-btn text-xs no-underline"
                            style={{ padding: '6px 14px' }}
                        >
                            🔗 Webサイト
                        </a>
                    )}
                    {isOwner && (
                        <button
                            onClick={() => onEdit?.(sponsor.id)}
                            className="guild-btn text-xs"
                            style={{
                                padding: '6px 14px',
                                background: 'linear-gradient(180deg, rgba(138, 133, 128, 0.3), rgba(138, 133, 128, 0.1) 50%, rgba(138, 133, 128, 0.3))',
                                borderColor: 'var(--guild-silver)',
                            }}
                        >
                            ✏️ 編集
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
