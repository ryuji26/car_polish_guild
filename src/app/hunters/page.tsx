'use client';

import { useState, useMemo } from 'react';
import HunterList from '@/components/hunters/HunterList';
import HunterFilter from '@/components/hunters/HunterFilter';
import { getHunterProfiles, mockScores } from '@/lib/mock-data';

export default function HuntersPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedHolidays, setSelectedHolidays] = useState<string[]>([]);

    const handleHolidayToggle = (key: string) => {
        setSelectedHolidays(prev =>
            prev.includes(key) ? prev.filter(h => h !== key) : [...prev, key]
        );
    };

    const hunterProfiles = getHunterProfiles();

    const filteredProfiles = useMemo(() => {
        let result = hunterProfiles;

        // Text search
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.hunter_name.toLowerCase().includes(q) ||
                p.title.toLowerCase().includes(q) ||
                p.bio.toLowerCase().includes(q)
            );
        }

        // Holiday filter
        if (selectedHolidays.length > 0) {
            result = result.filter(p =>
                selectedHolidays.some(h => p.regular_holidays.includes(h))
            );
        }

        return result;
    }, [searchQuery, selectedHolidays, hunterProfiles]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold mb-2" style={{
                    fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                    color: 'var(--guild-brass)',
                    textShadow: '0 0 15px rgba(196, 147, 63, 0.3)',
                }}>
                    👥 ハンター名簿
                </h1>
                <p className="text-sm" style={{ color: 'var(--guild-stone)' }}>
                    ギルド所属の職人を検索。定休日フィルターで協力者を見つけよう。
                </p>
                <div className="mt-2" style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, var(--guild-brass), transparent)',
                }} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar - Filter */}
                <div className="lg:col-span-1">
                    <HunterFilter
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        selectedHolidays={selectedHolidays}
                        onHolidayToggle={handleHolidayToggle}
                    />

                    {/* Stats */}
                    <div className="parchment-card p-4 mt-4">
                        <div className="flex items-center justify-between text-sm">
                            <span style={{ color: 'var(--guild-stone)' }}>検索結果</span>
                            <span style={{
                                color: 'var(--guild-brass)',
                                fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                                fontWeight: 'bold',
                            }}>
                                {filteredProfiles.length} / {hunterProfiles.length}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Main - Hunter List */}
                <div className="lg:col-span-3">
                    {filteredProfiles.length > 0 ? (
                        <HunterList profiles={filteredProfiles} scores={mockScores} />
                    ) : (
                        <div className="parchment-card p-12 text-center">
                            <div className="text-4xl mb-3">🔍</div>
                            <p className="text-base mb-1" style={{ color: 'var(--guild-parchment)' }}>
                                条件に該当するハンターが見つかりません
                            </p>
                            <p className="text-sm" style={{ color: 'var(--guild-stone)' }}>
                                検索条件を変更してお試しください。
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
