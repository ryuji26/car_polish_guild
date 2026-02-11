'use client';

import { WEEKDAYS } from '@/lib/constants';

interface HunterFilterProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    selectedHolidays: string[];
    onHolidayToggle: (key: string) => void;
}

export default function HunterFilter({
    searchQuery,
    onSearchChange,
    selectedHolidays,
    onHolidayToggle,
}: HunterFilterProps) {
    return (
        <div className="parchment-card p-5 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider" style={{
                color: 'var(--guild-brass)',
                fontFamily: "'Cinzel', serif",
            }}>
                🔍 ハンター検索
            </h3>

            {/* Text search */}
            <div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={e => onSearchChange(e.target.value)}
                    placeholder="ハンター名で検索..."
                    className="guild-input"
                />
            </div>

            {/* Holiday filter */}
            <div>
                <label className="block text-xs mb-2 uppercase tracking-wider" style={{ color: 'var(--guild-stone)' }}>
                    📅 定休日フィルター
                </label>
                <div className="flex flex-wrap gap-1.5">
                    {WEEKDAYS.map(day => {
                        const isSelected = selectedHolidays.includes(day.key);
                        return (
                            <button
                                key={day.key}
                                onClick={() => onHolidayToggle(day.key)}
                                className="px-2 py-1 text-xs rounded-sm transition-all duration-200 cursor-pointer"
                                style={{
                                    background: isSelected ? 'rgba(196, 147, 63, 0.2)' : 'rgba(26, 15, 10, 0.4)',
                                    border: `1px solid ${isSelected ? 'var(--guild-brass)' : 'var(--guild-iron)'}`,
                                    color: isSelected ? 'var(--guild-brass)' : 'var(--guild-stone)',
                                }}
                            >
                                {day.label}
                            </button>
                        );
                    })}
                </div>
                {selectedHolidays.length > 0 && (
                    <button
                        onClick={() => selectedHolidays.forEach(h => onHolidayToggle(h))}
                        className="mt-2 text-xs cursor-pointer bg-transparent border-none"
                        style={{ color: 'var(--guild-ember)' }}
                    >
                        ✕ フィルターをクリア
                    </button>
                )}
            </div>
        </div>
    );
}
