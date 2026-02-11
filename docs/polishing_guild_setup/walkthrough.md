# 研磨ギルド「鏡面への道」 - ウォークスルー

## 概要

モンスターハンターのギルド酒場を彷彿とさせる、研磨職人コミュニティプラットフォームを構築しました。Next.js (App Router) + Tailwind CSS v4 + Supabase + Recharts で構成されています。

---

## デザインシステム

![カラーパレット](/Users/ryuji/.gemini/antigravity/brain/5787dbb2-dfd8-4d48-a796-51bb0297325d/color_palette_1770791240343.png)

焦茶（`#1a0f0a`）を基調に、真鍮金（`#c4933f`）と火花オレンジ（`#e8731a`）をアクセントに配置。リベット装飾、羊皮紙テクスチャ、金属グラデーションボタンなど、ギルド酒場の世界観を再現するCSS意匠を実装。

---

## ページ一覧と検証結果

### ホーム画面（`/`）

![ホーム画面](/Users/ryuji/.gemini/antigravity/brain/5787dbb2-dfd8-4d48-a796-51bb0297325d/guild_home_page_1770792496681.png)

ヒーローセクション、3つの機能カード、ギルドステータス、世界観テキストを配置。

### 全ページ操作デモ

![操作録画](/Users/ryuji/.gemini/antigravity/brain/5787dbb2-dfd8-4d48-a796-51bb0297325d/guild_card_check_1770792523155.webp)

ギルドカード→クエストボード→ハンター名簿の3画面を巡回した操作録画。

---

## 実装した画面

| ルート | 画面名 | 主要機能 |
|--------|--------|----------|
| `/` | ギルドホール | ヒーロー、機能カード、ステータス |
| `/guild-card` | ギルドカード | レーダーチャート、プロフィール、定休日編集 |
| `/quest-board` | クエストボード | カテゴリフィルター、新規投稿(画像圧縮)、投稿一覧 |
| `/hunters` | ハンター名簿 | テキスト検索、定休日フィルター、スキルバー |
| `/login` | ログイン | メールパスワード認証(デモモード) |

---

## 主要コンポーネント

### レーダーチャート（魔法陣風）
- [RadarChart.tsx](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/components/guild-card/RadarChart.tsx) — recchartsベースに魔法陣SVGオーバーレイを追加
- 5項目（平面研磨/曲面研磨/鏡面仕上/ヘアライン/バフ仕上）を1〜5で表示

### 画像圧縮投稿
- [PostForm.tsx](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/components/quest-board/PostForm.tsx) — `browser-image-compression`で200KB以下に自動圧縮
- 圧縮前後のサイズ・削減率を表示

### 権限管理（RBAC）
- Master（👑）、Examiner（⚖️）、Member（🛡️）の3ロール
- [RLSポリシー](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/supabase/migrations/001_initial_schema.sql) で検定官以上のみスコア更新可能

---

## ファイル構成

```
polishing-guild/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (ホーム)
│   │   ├── globals.css (デザインシステム)
│   │   ├── guild-card/page.tsx
│   │   ├── quest-board/page.tsx
│   │   ├── hunters/page.tsx
│   │   └── login/page.tsx
│   ├── components/
│   │   ├── layout/ (GuildHeader, GuildFooter)
│   │   ├── guild-card/ (RadarChart, ProfileCard, HolidaySelector)
│   │   ├── quest-board/ (PostCard, PostForm, CategoryFilter)
│   │   └── hunters/ (HunterList, HunterFilter)
│   └── lib/
│       ├── constants.ts
│       ├── mock-data.ts
│       ├── image-compression.ts
│       └── supabase/ (client.ts, types.ts)
├── supabase/migrations/001_initial_schema.sql
└── .env.local.example
```

---

## 検証結果

| 項目 | 結果 |
|------|------|
| `npm run build` | ✅ 成功（5ルート生成） |
| ホーム画面表示 | ✅ ダークテーマ、ヒーロー、カード表示 |
| ギルドカード | ✅ レーダーチャート、プロフィール表示 |
| クエストボード | ✅ カテゴリフィルター、投稿一覧 |
| ハンター名簿 | ✅ 検索、定休日フィルター |
| ログイン | ✅ デモモード表示 |

---

## 次のステップ

1. **Supabase接続**: `.env.local.example`をコピーして`.env.local`に接続情報を設定
2. **SQLマイグレーション**: `supabase/migrations/001_initial_schema.sql`をSupabase SQLエディタで実行
3. **認証統合**: ログインページをSupabase Authと接続
4. **Storageバケット**: 投稿画像のアップロード先を設定
