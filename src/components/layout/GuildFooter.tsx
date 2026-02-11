export default function GuildFooter() {
    return (
        <footer style={{
            background: 'linear-gradient(0deg, rgba(26, 15, 10, 1), rgba(45, 27, 14, 0.9))',
            borderTop: '2px solid var(--guild-iron)',
        }}>
            {/* Top metal trim */}
            <div style={{
                height: '1px',
                background: 'linear-gradient(90deg, transparent, var(--guild-brass), transparent)',
            }} />

            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Guild info */}
                    <div className="text-center md:text-left">
                        <p className="text-sm m-0" style={{
                            color: 'var(--guild-brass)',
                            fontFamily: "'Cinzel', serif",
                        }}>
                            ⚒️ 研磨ギルド「鏡面への道」
                        </p>
                        <p className="text-xs mt-1 m-0" style={{ color: 'var(--guild-stone)' }}>
                            職人たちの技術を照らす酒場
                        </p>
                    </div>

                    {/* Decorative divider */}
                    <div className="hidden md:block flex-1 mx-8" style={{
                        height: '1px',
                        background: 'linear-gradient(90deg, transparent, var(--guild-iron), transparent)',
                    }} />

                    {/* Copyright */}
                    <p className="text-xs m-0" style={{ color: 'var(--guild-stone)' }}>
                        &copy; 2024 Polishing Guild. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
