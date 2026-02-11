'use client';

import {
    Radar,
    RadarChart as RechartsRadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
} from 'recharts';
import { SKILL_LABELS } from '@/lib/constants';
import { Score } from '@/lib/supabase/types';

interface SkillRadarChartProps {
    score: Score;
    size?: number;
}

export default function SkillRadarChart({ score, size = 300 }: SkillRadarChartProps) {
    const data = SKILL_LABELS.map(skill => ({
        subject: skill.label,
        value: score[skill.key as keyof Score] as number,
        fullMark: 5,
    }));

    return (
        <div className="relative" style={{ width: size, height: size, margin: '0 auto' }}>
            {/* Magic circle background */}
            <svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full"
                style={{ opacity: 0.15 }}
            >
                {/* Outer circle */}
                <circle cx="150" cy="150" r="140" fill="none" stroke="var(--guild-brass)" strokeWidth="1" />
                <circle cx="150" cy="150" r="135" fill="none" stroke="var(--guild-brass)" strokeWidth="0.5" strokeDasharray="4 4" />
                {/* Inner circles */}
                <circle cx="150" cy="150" r="100" fill="none" stroke="var(--guild-brass)" strokeWidth="0.5" />
                <circle cx="150" cy="150" r="60" fill="none" stroke="var(--guild-brass)" strokeWidth="0.5" />
                {/* Rune symbols / decorative lines */}
                {[0, 72, 144, 216, 288].map((angle, i) => {
                    const rad = (angle * Math.PI) / 180;
                    const x1 = 150 + Math.cos(rad) * 60;
                    const y1 = 150 + Math.sin(rad) * 60;
                    const x2 = 150 + Math.cos(rad) * 140;
                    const y2 = 150 + Math.sin(rad) * 140;
                    return (
                        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                            stroke="var(--guild-brass)" strokeWidth="0.5" strokeDasharray="6 3" />
                    );
                })}
                {/* Small decoration circles at vertices */}
                {[0, 72, 144, 216, 288].map((angle, i) => {
                    const rad = (angle * Math.PI) / 180;
                    const cx = 150 + Math.cos(rad) * 140;
                    const cy = 150 + Math.sin(rad) * 140;
                    return <circle key={i} cx={cx} cy={cy} r="4" fill="var(--guild-brass)" opacity="0.5" />;
                })}
            </svg>

            {/* Radar Chart */}
            <ResponsiveContainer width="100%" height="100%">
                <RechartsRadarChart cx="50%" cy="50%" outerRadius="65%" data={data}>
                    <PolarGrid
                        stroke="var(--guild-iron)"
                        strokeWidth={0.5}
                    />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={{
                            fill: 'var(--guild-parchment)',
                            fontSize: 11,
                            fontFamily: "'Noto Sans JP', sans-serif",
                        }}
                    />
                    <PolarRadiusAxis
                        angle={90}
                        domain={[0, 5]}
                        tick={{
                            fill: 'var(--guild-stone)',
                            fontSize: 9,
                        }}
                        tickCount={6}
                    />
                    <Radar
                        name="Skills"
                        dataKey="value"
                        stroke="var(--guild-ember)"
                        fill="var(--guild-ember)"
                        fillOpacity={0.25}
                        strokeWidth={2}
                        dot={{
                            r: 4,
                            fill: 'var(--guild-brass)',
                            stroke: 'var(--guild-ember)',
                            strokeWidth: 2,
                        }}
                    />
                </RechartsRadarChart>
            </ResponsiveContainer>

            {/* Center glow effect */}
            <div className="absolute inset-0 pointer-events-none" style={{
                background: 'radial-gradient(circle at center, rgba(232, 115, 26, 0.05) 0%, transparent 60%)',
            }} />
        </div>
    );
}
