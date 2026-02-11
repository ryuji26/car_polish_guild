'use client';

import { useState } from 'react';
import ProfileCard from '@/components/guild-card/ProfileCard';
import HolidaySelector from '@/components/guild-card/HolidaySelector';
import { mockProfiles, mockScores } from '@/lib/mock-data';

export default function GuildCardPage() {
    const [selectedProfileId, setSelectedProfileId] = useState('1');
    const [editHolidays, setEditHolidays] = useState<string[]>([]);
    const [showEdit, setShowEdit] = useState(false);

    const selectedProfile = mockProfiles.find(p => p.id === selectedProfileId)!;
    const selectedScore = mockScores.find(s => s.user_id === selectedProfileId)!;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold mb-2" style={{
                    fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                    color: 'var(--guild-brass)',
                    textShadow: '0 0 15px rgba(196, 147, 63, 0.3)',
                }}>
                    📜 ギルドカード
                </h1>
                <p className="text-sm" style={{ color: 'var(--guild-stone)' }}>
                    職人のスキルと情報を閲覧。検定官以上はスコアを編集可能。
                </p>
                <div className="mt-2" style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, var(--guild-brass), transparent)',
                }} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Selector */}
                <div className="lg:col-span-1">
                    <div className="parchment-card p-4 mb-4">
                        <h3 className="text-sm font-semibold mb-3 uppercase tracking-wider" style={{
                            color: 'var(--guild-brass)',
                            fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                        }}>
                            ⚔ 職人を選択
                        </h3>
                        <div className="space-y-2">
                            {mockProfiles.map(profile => (
                                <button
                                    key={profile.id}
                                    onClick={() => {
                                        setSelectedProfileId(profile.id);
                                        setEditHolidays(profile.regular_holidays);
                                    }}
                                    className="w-full text-left px-3 py-2.5 rounded-sm transition-all duration-200 cursor-pointer flex items-center gap-3"
                                    style={{
                                        background: selectedProfileId === profile.id
                                            ? 'rgba(196, 147, 63, 0.15)'
                                            : 'transparent',
                                        border: `1px solid ${selectedProfileId === profile.id ? 'var(--guild-brass)' : 'transparent'}`,
                                        color: selectedProfileId === profile.id
                                            ? 'var(--guild-brass)'
                                            : 'var(--guild-parchment)',
                                    }}
                                >
                                    <div className="flex items-center justify-center rounded-full shrink-0" style={{
                                        width: 32,
                                        height: 32,
                                        background: `${profile.role === 'master' ? 'var(--guild-brass)' : profile.role === 'examiner' ? 'var(--guild-ember)' : 'var(--guild-stone)'}22`,
                                        border: `1px solid ${profile.role === 'master' ? 'var(--guild-brass)' : profile.role === 'examiner' ? 'var(--guild-ember)' : 'var(--guild-iron)'}`,
                                        fontSize: 14,
                                        fontFamily: "'Cinzel', serif",
                                        color: profile.role === 'master' ? 'var(--guild-brass)' : profile.role === 'examiner' ? 'var(--guild-ember)' : 'var(--guild-parchment)',
                                    }}>
                                        {profile.hunter_name.charAt(0)}
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-sm font-medium truncate">{profile.hunter_name}</div>
                                        <div className="text-xs" style={{ color: 'var(--guild-stone)' }}>{profile.title}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Holiday Edit Panel */}
                    <div className="parchment-card p-4">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-semibold uppercase tracking-wider" style={{
                                color: 'var(--guild-brass)',
                                fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                            }}>
                                ✏️ 定休日編集
                            </h3>
                            <button
                                onClick={() => setShowEdit(!showEdit)}
                                className="guild-btn text-xs"
                                style={{ padding: '4px 12px' }}
                            >
                                {showEdit ? '閉じる' : '編集'}
                            </button>
                        </div>
                        {showEdit && (
                            <HolidaySelector
                                selected={editHolidays}
                                onChange={setEditHolidays}
                            />
                        )}
                    </div>
                </div>

                {/* Profile Card Display */}
                <div className="lg:col-span-2 flex justify-center">
                    <ProfileCard profile={selectedProfile} score={selectedScore} />
                </div>
            </div>
        </div>
    );
}
