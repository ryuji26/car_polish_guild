'use client';

import { CATEGORIES, CategoryKey } from '@/lib/constants';

interface CategoryFilterProps {
    selected: CategoryKey | 'all';
    onChange: (cat: CategoryKey | 'all') => void;
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
    return (
        <div className="flex flex-wrap gap-2">
            <button
                onClick={() => onChange('all')}
                className="px-3 py-1.5 text-sm rounded-sm border cursor-pointer transition-all duration-200"
                style={{
                    background: selected === 'all' ? 'rgba(196, 147, 63, 0.2)' : 'rgba(26, 15, 10, 0.6)',
                    borderColor: selected === 'all' ? 'var(--guild-brass)' : 'var(--guild-iron)',
                    color: selected === 'all' ? 'var(--guild-brass)' : 'var(--guild-stone)',
                }}
            >
                🏛️ 全て
            </button>
            {(Object.entries(CATEGORIES) as [CategoryKey, typeof CATEGORIES[CategoryKey]][]).map(([key, cat]) => (
                <button
                    key={key}
                    onClick={() => onChange(key)}
                    className={`badge-${key} px-3 py-1.5 text-sm rounded-sm border cursor-pointer transition-all duration-200`}
                    style={{
                        opacity: selected === key || selected === 'all' ? 1 : 0.5,
                    }}
                >
                    {cat.icon} {cat.label}
                </button>
            ))}
        </div>
    );
}
