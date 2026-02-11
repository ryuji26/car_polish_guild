'use client';

import { Post, Profile } from '@/lib/supabase/types';
import { CATEGORIES, CategoryKey } from '@/lib/constants';

interface PostCardProps {
    post: Post & { author: Profile };
}

function timeAgo(dateStr: string): string {
    const now = new Date();
    const date = new Date(dateStr);
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diff < 60) return `${diff}秒前`;
    if (diff < 3600) return `${Math.floor(diff / 60)}分前`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}時間前`;
    if (diff < 2592000) return `${Math.floor(diff / 86400)}日前`;
    return date.toLocaleDateString('ja-JP');
}

export default function PostCard({ post }: PostCardProps) {
    const cat = CATEGORIES[post.category as CategoryKey];

    return (
        <div className="parchment-card p-5 transition-all duration-300 group cursor-pointer"
            style={{
                borderColor: 'var(--guild-iron)',
            }}
            onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--guild-brass)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px rgba(196, 147, 63, 0.1)';
            }}
            onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--guild-iron)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            }}
        >
            {/* Category + Meta */}
            <div className="flex items-center justify-between mb-3">
                <span className={`badge-${post.category} px-2 py-0.5 text-xs rounded-sm border`}
                    style={{ fontFamily: "'Noto Sans JP', sans-serif" }}>
                    {cat.icon} {cat.label}
                </span>
                <span className="text-xs" style={{ color: 'var(--guild-stone)' }}>
                    {timeAgo(post.created_at)}
                </span>
            </div>

            {/* Title */}
            <h3 className="text-base font-semibold mb-2 leading-snug" style={{
                color: 'var(--guild-parchment)',
            }}>
                {post.title}
            </h3>

            {/* Body preview */}
            <p className="text-sm mb-3 leading-relaxed" style={{
                color: 'var(--guild-stone)',
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
            }}>
                {post.body}
            </p>

            {/* Image preview */}
            {post.image_url && (
                <div className="mb-3 rounded overflow-hidden" style={{
                    border: '1px solid var(--guild-iron)',
                }}>
                    <img src={post.image_url} alt="" className="w-full h-40 object-cover" />
                </div>
            )}

            {/* Author */}
            <div className="flex items-center gap-2 pt-2" style={{
                borderTop: '1px solid var(--guild-iron)',
            }}>
                <div className="flex items-center justify-center rounded-full" style={{
                    width: 28,
                    height: 28,
                    background: 'rgba(196, 147, 63, 0.15)',
                    border: '1px solid var(--guild-iron)',
                    fontSize: 12,
                    color: 'var(--guild-brass)',
                }}>
                    {post.author.hunter_name.charAt(0)}
                </div>
                <span className="text-xs" style={{ color: 'var(--guild-parchment)' }}>
                    {post.author.hunter_name}
                </span>
                <span className="text-xs" style={{ color: 'var(--guild-stone)' }}>
                    · {post.author.title}
                </span>
            </div>
        </div>
    );
}
