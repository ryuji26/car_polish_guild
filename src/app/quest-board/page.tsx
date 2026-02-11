'use client';

import { useState } from 'react';
import PostCard from '@/components/quest-board/PostCard';
import PostForm from '@/components/quest-board/PostForm';
import CategoryFilter from '@/components/quest-board/CategoryFilter';
import { getPostsWithAuthors } from '@/lib/mock-data';
import { CategoryKey } from '@/lib/constants';
import { Post, Profile } from '@/lib/supabase/types';

export default function QuestBoardPage() {
    const [selectedCategory, setSelectedCategory] = useState<CategoryKey | 'all'>('all');
    const [showForm, setShowForm] = useState(false);
    const [posts, setPosts] = useState<(Post & { author: Profile })[]>(getPostsWithAuthors());

    const filteredPosts = selectedCategory === 'all'
        ? posts
        : posts.filter(p => p.category === selectedCategory);

    const handleNewPost = (data: {
        title: string;
        body: string;
        category: CategoryKey;
        imageFile: File | null;
    }) => {
        // In demo mode, add to local state
        const newPost: Post & { author: Profile } = {
            id: `p${Date.now()}`,
            author_id: '1',
            category: data.category,
            title: data.title,
            body: data.body,
            image_url: data.imageFile ? URL.createObjectURL(data.imageFile) : null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            author: {
                id: '1',
                hunter_name: '鉄火の鍛治郎',
                title: 'ギルドマスター',
                avatar_url: null,
                role: 'master',
                regular_holidays: ['sunday', 'holiday'],
                bio: '',
                created_at: '',
                updated_at: '',
            },
        };
        setPosts([newPost, ...posts]);
        setShowForm(false);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold mb-2" style={{
                            fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                            color: 'var(--guild-brass)',
                            textShadow: '0 0 15px rgba(196, 147, 63, 0.3)',
                        }}>
                            📋 クエストボード
                        </h1>
                        <p className="text-sm" style={{ color: 'var(--guild-stone)' }}>
                            依頼、イベント、技術相談、雑談。ギルドの掲示板。
                        </p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="guild-btn"
                    >
                        {showForm ? '✕ 閉じる' : '📝 新規投稿'}
                    </button>
                </div>
                <div className="mt-2" style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, var(--guild-brass), transparent)',
                }} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Post Form */}
                    {showForm && (
                        <PostForm onSubmit={handleNewPost} />
                    )}

                    {/* Category Filter */}
                    <div className="parchment-card p-4">
                        <CategoryFilter
                            selected={selectedCategory}
                            onChange={setSelectedCategory}
                        />
                    </div>

                    {/* Posts List */}
                    <div className="space-y-4">
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map(post => (
                                <PostCard key={post.id} post={post} />
                            ))
                        ) : (
                            <div className="parchment-card p-12 text-center">
                                <div className="text-4xl mb-3">📭</div>
                                <p className="text-sm" style={{ color: 'var(--guild-stone)' }}>
                                    このカテゴリにはまだクエストがありません。
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                    {/* Category Stats */}
                    <div className="parchment-card p-5">
                        <h3 className="text-sm font-semibold mb-4 uppercase tracking-wider" style={{
                            color: 'var(--guild-brass)',
                            fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                        }}>
                            📊 カテゴリ別投稿数
                        </h3>
                        <div className="space-y-3">
                            {[
                                { key: 'help', label: 'ヘルプ募集', icon: '⚔️', count: posts.filter(p => p.category === 'help').length },
                                { key: 'event', label: 'イベント', icon: '🏰', count: posts.filter(p => p.category === 'event').length },
                                { key: 'tech', label: '技術相談', icon: '🔧', count: posts.filter(p => p.category === 'tech').length },
                                { key: 'chat', label: '雑談', icon: '🍺', count: posts.filter(p => p.category === 'chat').length },
                            ].map(cat => (
                                <div key={cat.key} className="flex items-center justify-between">
                                    <span className="text-sm flex items-center gap-2" style={{ color: 'var(--guild-parchment)' }}>
                                        {cat.icon} {cat.label}
                                    </span>
                                    <span className="text-sm font-bold" style={{
                                        color: 'var(--guild-brass)',
                                        fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                                    }}>
                                        {cat.count}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Rules */}
                    <div className="parchment-card p-5">
                        <h3 className="text-sm font-semibold mb-3 uppercase tracking-wider" style={{
                            color: 'var(--guild-brass)',
                            fontFamily: "var(--font-cinzel), 'Cinzel', serif",
                        }}>
                            📜 掲示板の掟
                        </h3>
                        <ul className="space-y-2 text-xs list-none p-0 m-0" style={{ color: 'var(--guild-stone)' }}>
                            <li className="flex items-start gap-2">
                                <span style={{ color: 'var(--guild-ember)' }}>▸</span>
                                <span>礼節を重んじ、互いを尊重すること。</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span style={{ color: 'var(--guild-ember)' }}>▸</span>
                                <span>適切なカテゴリを選択すること。</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span style={{ color: 'var(--guild-ember)' }}>▸</span>
                                <span>画像は自動圧縮されます（200KB以下）。</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span style={{ color: 'var(--guild-ember)' }}>▸</span>
                                <span>ギルドマスターの裁定は最終とする。</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
