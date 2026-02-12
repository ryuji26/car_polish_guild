'use client';

import { Sponsor } from '@/lib/supabase/types';

const planLabels: Record<string, string> = {
    gold: '🥇',
    silver: '🥈',
    bronze: '🥉',
};

interface SponsorOrderAdminProps {
    sponsors: Sponsor[];
    onReorder: (sponsors: Sponsor[]) => void;
}

export default function SponsorOrderAdmin({ sponsors, onReorder }: SponsorOrderAdminProps) {
    const moveUp = (index: number) => {
        if (index === 0) return;
        const newList = [...sponsors];
        [newList[index - 1], newList[index]] = [newList[index], newList[index - 1]];
        // Update display_order
        const reordered = newList.map((s, i) => ({ ...s, display_order: i + 1 }));
        onReorder(reordered);
    };

    const moveDown = (index: number) => {
        if (index === sponsors.length - 1) return;
        const newList = [...sponsors];
        [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
        const reordered = newList.map((s, i) => ({ ...s, display_order: i + 1 }));
        onReorder(reordered);
    };

    return (
        <div className="parchment-card p-4">
            <h3
                className="text-sm font-bold mb-3 flex items-center gap-2"
                style={{
                    color: 'var(--guild-brass)',
                    fontFamily: "'Cinzel', serif",
                }}
            >
                👑 掲載順管理
            </h3>
            <p className="text-xs mb-3" style={{ color: 'var(--guild-stone)' }}>
                マスター権限で掲載順を変更できます
            </p>
            <div className="flex flex-col gap-2">
                {sponsors.map((sponsor, index) => (
                    <div
                        key={sponsor.id}
                        className="flex items-center gap-2 p-2 rounded"
                        style={{
                            background: 'rgba(26, 15, 10, 0.6)',
                            border: '1px solid var(--guild-iron)',
                        }}
                    >
                        {/* Order number */}
                        <span
                            className="text-xs font-bold w-5 text-center"
                            style={{
                                color: 'var(--guild-brass)',
                                fontFamily: "'Cinzel', serif",
                            }}
                        >
                            {index + 1}
                        </span>

                        {/* Plan icon */}
                        <span className="text-sm">{planLabels[sponsor.plan] || '📋'}</span>

                        {/* Company name */}
                        <span
                            className="text-xs flex-1 truncate"
                            style={{ color: 'var(--guild-parchment)' }}
                        >
                            {sponsor.company_name}
                        </span>

                        {/* Arrows */}
                        <div className="flex gap-1">
                            <button
                                className="order-arrow"
                                onClick={() => moveUp(index)}
                                disabled={index === 0}
                                aria-label="上に移動"
                            >
                                ▲
                            </button>
                            <button
                                className="order-arrow"
                                onClick={() => moveDown(index)}
                                disabled={index === sponsors.length - 1}
                                aria-label="下に移動"
                            >
                                ▼
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <p className="text-xs mt-3" style={{ color: 'var(--guild-stone)', fontStyle: 'italic' }}>
                ※ 順番変更はデモモードです
            </p>
        </div>
    );
}
