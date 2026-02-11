'use client';

import { useState, useRef } from 'react';
import { CATEGORIES, CategoryKey } from '@/lib/constants';
import { compressImage, formatFileSize } from '@/lib/image-compression';

interface PostFormProps {
    onSubmit: (data: {
        title: string;
        body: string;
        category: CategoryKey;
        imageFile: File | null;
    }) => void;
}

export default function PostForm({ onSubmit }: PostFormProps) {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [category, setCategory] = useState<CategoryKey>('chat');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [compressing, setCompressing] = useState(false);
    const [originalSize, setOriginalSize] = useState<number>(0);
    const [compressedSize, setCompressedSize] = useState<number>(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setOriginalSize(file.size);
        setCompressing(true);

        try {
            const compressed = await compressImage(file);
            setCompressedSize(compressed.size);
            setImageFile(compressed);

            const reader = new FileReader();
            reader.onload = (ev) => setImagePreview(ev.target?.result as string);
            reader.readAsDataURL(compressed);
        } catch {
            // Fallback to original
            setImageFile(file);
            setCompressedSize(file.size);
        } finally {
            setCompressing(false);
        }
    };

    const removeImage = () => {
        setImageFile(null);
        setImagePreview(null);
        setOriginalSize(0);
        setCompressedSize(0);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !body.trim()) return;
        onSubmit({ title, body, category, imageFile });
        setTitle('');
        setBody('');
        setCategory('chat');
        removeImage();
    };

    return (
        <form onSubmit={handleSubmit} className="parchment-card p-6">
            <h3 className="text-lg font-semibold mb-4" style={{
                fontFamily: "'Cinzel', serif",
                color: 'var(--guild-brass)',
            }}>
                📝 新規クエスト投稿
            </h3>

            {/* Category selection */}
            <div className="mb-4">
                <label className="block text-xs mb-2 uppercase tracking-wider" style={{ color: 'var(--guild-stone)' }}>
                    カテゴリ
                </label>
                <div className="flex flex-wrap gap-2">
                    {(Object.entries(CATEGORIES) as [CategoryKey, typeof CATEGORIES[CategoryKey]][]).map(([key, cat]) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setCategory(key)}
                            className={`badge-${key} px-3 py-1.5 text-sm rounded-sm border cursor-pointer transition-all duration-200`}
                            style={{
                                opacity: category === key ? 1 : 0.5,
                                transform: category === key ? 'scale(1.05)' : 'scale(1)',
                            }}
                        >
                            {cat.icon} {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Title */}
            <div className="mb-4">
                <label className="block text-xs mb-2 uppercase tracking-wider" style={{ color: 'var(--guild-stone)' }}>
                    タイトル
                </label>
                <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="クエスト名を入力..."
                    className="guild-input"
                    required
                />
            </div>

            {/* Body */}
            <div className="mb-4">
                <label className="block text-xs mb-2 uppercase tracking-wider" style={{ color: 'var(--guild-stone)' }}>
                    内容
                </label>
                <textarea
                    value={body}
                    onChange={e => setBody(e.target.value)}
                    placeholder="クエストの詳細を記述..."
                    className="guild-textarea"
                    rows={5}
                    required
                />
            </div>

            {/* Image upload */}
            <div className="mb-5">
                <label className="block text-xs mb-2 uppercase tracking-wider" style={{ color: 'var(--guild-stone)' }}>
                    📷 画像添付（自動圧縮）
                </label>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                />

                {!imagePreview ? (
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full py-8 rounded-sm cursor-pointer transition-all duration-200"
                        style={{
                            background: 'rgba(26, 15, 10, 0.5)',
                            border: '2px dashed var(--guild-iron)',
                            color: 'var(--guild-stone)',
                        }}
                        onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'var(--guild-brass)';
                            (e.currentTarget as HTMLElement).style.color = 'var(--guild-brass)';
                        }}
                        onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'var(--guild-iron)';
                            (e.currentTarget as HTMLElement).style.color = 'var(--guild-stone)';
                        }}
                    >
                        {compressing ? (
                            <span className="ember-pulse">⚙️ 画像を圧縮中...</span>
                        ) : (
                            <span>🖼️ クリックして画像を選択</span>
                        )}
                    </button>
                ) : (
                    <div className="relative rounded-sm overflow-hidden" style={{
                        border: '1px solid var(--guild-iron)',
                    }}>
                        <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover" />
                        <div className="absolute top-2 right-2 flex gap-2">
                            <button
                                type="button"
                                onClick={removeImage}
                                className="w-8 h-8 flex items-center justify-center rounded-full cursor-pointer"
                                style={{
                                    background: 'rgba(139, 26, 26, 0.9)',
                                    border: '1px solid var(--guild-blood)',
                                    color: 'var(--guild-parchment)',
                                    fontSize: 14,
                                }}
                            >
                                ✕
                            </button>
                        </div>
                        {/* Compression info */}
                        <div className="px-3 py-2 text-xs flex items-center justify-between" style={{
                            background: 'rgba(26, 15, 10, 0.9)',
                            color: 'var(--guild-stone)',
                        }}>
                            <span>元: {formatFileSize(originalSize)}</span>
                            <span>→</span>
                            <span style={{ color: 'var(--guild-brass)' }}>
                                圧縮後: {formatFileSize(compressedSize)}
                            </span>
                            <span style={{ color: originalSize > compressedSize ? 'var(--guild-brass)' : 'var(--guild-stone)' }}>
                                ({originalSize > 0 ? Math.round((1 - compressedSize / originalSize) * 100) : 0}% 削減)
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {/* Submit */}
            <button type="submit" className="guild-btn w-full">
                ⚔ クエストを投稿
            </button>
        </form>
    );
}
