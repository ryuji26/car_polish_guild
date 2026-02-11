'use client';

import { Profile, Score } from '@/lib/supabase/types';
import { ROLES, WEEKDAYS } from '@/lib/constants';
import SkillRadarChart from './RadarChart';

interface ProfileCardProps {
    profile: Profile;
    score: Score;
}

// Generate initials avatar
function AvatarPlaceholder({ name, role }: { name: string; role: string }) {
    const initial = name.charAt(0);
    const roleColors: Record<string, string> = {
        master: 'var(--guild-brass)',
        examiner: 'var(--guild-ember)',
        member: 'var(--guild-stone)',
    };

    return (
        <div className="flex items-center justify-center rounded-full" style={{
            width: 80,
            height: 80,
            background: `linear-gradient(135deg, ${roleColors[role] || 'var(--guild-stone)'}33, ${roleColors[role] || 'var(--guild-stone)'}11)`,
            border: `2px solid ${roleColors[role] || 'var(--guild-stone)'}`,
            fontSize: 32,
            fontFamily: "'Cinzel', serif",
            color: roleColors[role] || 'var(--guild-stone)',
            textShadow: `0 0 10px ${roleColors[role] || 'var(--guild-stone)'}66`,
        }}>
            {initial}
        </div>
    );
}

export default function ProfileCard({ profile, score }: ProfileCardProps) {
    const roleInfo = ROLES[profile.role];
    const holidays = profile.regular_holidays
        .map(h => WEEKDAYS.find(w => w.key === h)?.label)
        .filter(Boolean);

    return (
        <div className="parchment-card rivet-corners p-6 transition-all duration-300 hover:shadow-lg"
            style={{ maxWidth: 480 }}>
            {/* Header: Avatar + Basic Info */}
            <div className="flex items-start gap-4 mb-5">
                <AvatarPlaceholder name={profile.hunter_name} role={profile.role} />
                <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold m-0 leading-tight" style={{
                        fontFamily: "'Cinzel', serif",
                        color: 'var(--guild-brass)',
                        textShadow: '0 0 8px rgba(196, 147, 63, 0.3)',
                    }}>
                        {profile.hunter_name}
                    </h3>
                    <p className="text-sm mt-1 mb-2" style={{ color: 'var(--guild-stone)' }}>
                        {profile.title}
                    </p>
                    {/* Role badge */}
                    <span className="inline-flex items-center gap-1 px-3 py-1 text-xs rounded-sm" style={{
                        background: `color-mix(in srgb, ${roleInfo.color === 'guild-brass' ? 'var(--guild-brass)' : roleInfo.color === 'guild-ember' ? 'var(--guild-ember)' : 'var(--guild-stone)'} 15%, transparent)`,
                        border: `1px solid ${roleInfo.color === 'guild-brass' ? 'var(--guild-brass)' : roleInfo.color === 'guild-ember' ? 'var(--guild-ember)' : 'var(--guild-stone)'}`,
                        color: roleInfo.color === 'guild-brass' ? 'var(--guild-brass)' : roleInfo.color === 'guild-ember' ? 'var(--guild-ember)' : 'var(--guild-stone)',
                    }}>
                        {roleInfo.badge} {roleInfo.label}
                    </span>
                </div>
            </div>

            {/* Divider */}
            <div className="my-4" style={{
                height: '1px',
                background: 'linear-gradient(90deg, transparent, var(--guild-iron), transparent)',
            }} />

            {/* Radar Chart */}
            <div className="mb-4">
                <h4 className="text-sm font-semibold mb-2 text-center" style={{
                    color: 'var(--guild-brass)',
                    fontFamily: "'Cinzel', serif",
                    letterSpacing: '2px',
                }}>
                    ⚔ SKILL CHART ⚔
                </h4>
                <SkillRadarChart score={score} size={260} />
            </div>

            {/* Divider */}
            <div className="my-4" style={{
                height: '1px',
                background: 'linear-gradient(90deg, transparent, var(--guild-iron), transparent)',
            }} />

            {/* Bio */}
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--guild-parchment)' }}>
                {profile.bio}
            </p>

            {/* Holidays */}
            <div>
                <h4 className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{
                    color: 'var(--guild-stone)',
                }}>
                    📅 定休日
                </h4>
                <div className="flex flex-wrap gap-1">
                    {holidays.length > 0 ? holidays.map((day, i) => (
                        <span key={i} className="px-2 py-0.5 text-xs rounded-sm" style={{
                            background: 'rgba(107, 100, 96, 0.2)',
                            border: '1px solid var(--guild-iron)',
                            color: 'var(--guild-parchment)',
                        }}>
                            {day}
                        </span>
                    )) : (
                        <span className="text-xs" style={{ color: 'var(--guild-stone)' }}>未設定</span>
                    )}
                </div>
            </div>
        </div>
    );
}
