'use client';

import { useState } from 'react';
import { WEEKDAYS, WeekdayKey } from '@/lib/constants';

interface HolidaySelectorProps {
    selected: string[];
    onChange: (holidays: string[]) => void;
}

export default function HolidaySelector({ selected, onChange }: HolidaySelectorProps) {
    const toggle = (key: string) => {
        if (selected.includes(key)) {
            onChange(selected.filter(h => h !== key));
        } else {
            onChange([...selected, key]);
        }
    };

    return (
        <div>
            <h4 className="text-sm font-semibold mb-3 uppercase tracking-wider" style={{
                color: 'var(--guild-brass)',
                fontFamily: "'Cinzel', serif",
            }}>
                📅 定休日設定
            </h4>
            <div className="flex flex-wrap gap-2">
                {WEEKDAYS.map(day => {
                    const isSelected = selected.includes(day.key);
                    return (
                        <button
                            key={day.key}
                            onClick={() => toggle(day.key)}
                            className="px-3 py-1.5 text-sm rounded-sm transition-all duration-200 cursor-pointer"
                            style={{
                                background: isSelected
                                    ? 'rgba(196, 147, 63, 0.2)'
                                    : 'rgba(26, 15, 10, 0.6)',
                                border: `1px solid ${isSelected ? 'var(--guild-brass)' : 'var(--guild-iron)'}`,
                                color: isSelected ? 'var(--guild-brass)' : 'var(--guild-stone)',
                                boxShadow: isSelected ? '0 0 8px rgba(196, 147, 63, 0.15)' : 'none',
                            }}
                        >
                            {isSelected ? '✓ ' : ''}{day.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
