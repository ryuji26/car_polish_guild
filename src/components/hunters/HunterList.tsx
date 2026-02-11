'use client';

import { Profile, Score } from '@/lib/supabase/types';
import { ROLES, WEEKDAYS } from '@/lib/constants';
import SkillRadarChart from '@/components/guild-card/RadarChart';

interface HunterListProps {
    profiles: Profile[];
    scores: Score[];
}

export default function HunterList({ profiles, scores }: HunterListProps) {
    const getScore = (userId: string) => scores.find(s => s.user_id === userId);

    const getAverageScore = (score: Score | undefined) => {
        if (!score) return 0;
        return ((score.skill_a + score.skill_b + score.skill_c + score.skill_d + score.skill_e) / 5).toFixed(1);
    };

    return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {profiles.map(profile => {
                const score = getScore(profile.id);
                const roleInfo = ROLES[profile.role];
                const holidays = profile.regular_holidays
                    .map(h => WEEKDAYS.find(w => w.key === h)?.label)
                    .filter(Boolean);

                return (
                    <div
                        key={profile.id}
                        className="parchment-card p-5 transition-all duration-300"
                        onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'var(--guild-brass)';
                            (e.currentTarget as HTMLElement).style.boxShadow = '0 0 15px rgba(196, 147, 63, 0.1)';
                        }}
                        onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'var(--guild-iron)';
                            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                        }}
                    >
                        {/* Header: Avatar + Info */}
                        <div className="flex items-center gap-3 mb-3">
                            {/* Avatar */}
                            <div className="flex items-center justify-center rounded-full shrink-0" style={{
                                width: 44,
                                height: 44,
                                background: `linear-gradient(135deg, ${profile.role === 'master' ? 'var(--guild-brass)' : profile.role === 'examiner' ? 'var(--guild-ember)' : 'var(--guild-stone)'}22, transparent)`,
                                border: `2px solid ${profile.role === 'master' ? 'var(--guild-brass)' : profile.role === 'examiner' ? 'var(--guild-ember)' : 'var(--guild-iron)'}`,
                                fontSize: 18,
                                fontFamily: "'Cinzel', serif",
                                color: profile.role === 'master' ? 'var(--guild-brass)' : profile.role === 'examiner' ? 'var(--guild-ember)' : 'var(--guild-parchment)',
                            }}>
                                {profile.hunter_name.charAt(0)}
                            </div>

                            {/* Name + Role */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <h3 className="text-sm font-semibold m-0 truncate" style={{
                                        color: 'var(--guild-parchment)',
                                    }}>
                                        {profile.hunter_name}
                                    </h3>
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm" style={{
                                        background: `${profile.role === 'master' ? 'var(--guild-brass)' : profile.role === 'examiner' ? 'var(--guild-ember)' : 'var(--guild-stone)'}22`,
                                        border: `1px solid ${profile.role === 'master' ? 'var(--guild-brass)' : profile.role === 'examiner' ? 'var(--guild-ember)' : 'var(--guild-iron)'}`,
                                        color: profile.role === 'master' ? 'var(--guild-brass)' : profile.role === 'examiner' ? 'var(--guild-ember)' : 'var(--guild-stone)',
                                        fontSize: 10,
                                    }}>
                                        {roleInfo.badge} {roleInfo.label}
                                    </span>
                                </div>
                                <p className="text-xs mt-0.5 mb-0" style={{ color: 'var(--guild-stone)' }}>
                                    {profile.title}
                                </p>
                            </div>

                            {/* Average Score */}
                            <div className="text-center shrink-0">
                                <div className="text-xl font-bold" style={{
                                    color: 'var(--guild-brass)',
                                    fontFamily: "'Cinzel', serif",
                                    textShadow: '0 0 8px rgba(196, 147, 63, 0.3)',
                                }}>
                                    {getAverageScore(score)}
                                </div>
                                <div style={{ color: 'var(--guild-stone)', fontSize: 10 }}>
                                    平均
                                </div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div style={{
                            height: '1px',
                            background: 'linear-gradient(90deg, transparent, var(--guild-iron), transparent)',
                        }} />

                        {/* Radar Chart */}
                        {score && (
                            <div className="mt-2">
                                <SkillRadarChart score={score} size={200} />
                            </div>
                        )}

                        {/* Divider */}
                        <div style={{
                            height: '1px',
                            background: 'linear-gradient(90deg, transparent, var(--guild-iron), transparent)',
                            marginTop: 4,
                        }} />

                        {/* Holidays */}
                        <div className="mt-3 flex items-center gap-2 flex-wrap">
                            <span className="text-xs" style={{ color: 'var(--guild-stone)', fontSize: 10 }}>📅</span>
                            {holidays.length > 0 ? holidays.map((day, i) => (
                                <span key={i} className="px-1.5 py-0.5 rounded-sm" style={{
                                    background: 'rgba(107, 100, 96, 0.15)',
                                    border: '1px solid var(--guild-iron)',
                                    color: 'var(--guild-stone)',
                                    fontSize: 10,
                                }}>
                                    {day}
                                </span>
                            )) : (
                                <span style={{ color: 'var(--guild-stone)', fontSize: 10 }}>未設定</span>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
