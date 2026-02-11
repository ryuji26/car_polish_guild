# 研磨ギルド「鏡面への道」 - Task Breakdown

## プロジェクト情報
- **リポジトリ**: `/Users/ryuji/.gemini/antigravity/scratch/polishing-guild`
- **GitHub**: https://github.com/ryuji26/car_polish_guild.git
- **技術スタック**: Next.js 16 (App Router) + Tailwind CSS v4 + Supabase + Recharts
- **開発サーバー**: `cd /Users/ryuji/.gemini/antigravity/scratch/polishing-guild && npm run dev`

---

## Phase 1: Planning & Design ✅
- [x] カラーパレット・デザインシステム設計
- [x] Supabaseテーブル設計（profiles, scores, posts）
- [x] 実装計画書の作成・承認

## Phase 2: Project Setup ✅
- [x] Next.js (App Router) + Tailwind CSS v4 プロジェクト初期化
- [x] 依存パッケージ追加（recharts, browser-image-compression, @supabase/supabase-js, @supabase/ssr）
- [x] デザインシステム構築（globals.css: カラートークン、リベット装飾、羊皮紙カード、金属ボタン）

## Phase 3: Core Components ✅
- [x] GuildHeader（ナビゲーション + メタル装飾トリム）
- [x] GuildFooter
- [x] SkillRadarChart（recharts + 魔法陣SVGオーバーレイ）
- [x] ProfileCard（アバター、ロールバッジ、レーダーチャート、定休日）
- [x] HolidaySelector（トグル式定休日選択）
- [x] PostCard / PostForm / CategoryFilter（クエストボード系）
- [x] HunterList（レーダーチャート付き2カラムグリッド）/ HunterFilter

## Phase 4: Pages ✅
- [x] `/` ギルドホール（ヒーロー、機能カード、ステータス、ロアテキスト）
- [x] `/guild-card` ギルドカード（プロフィール選択 + レーダーチャート + 定休日編集）
- [x] `/quest-board` クエストボード（投稿フォーム + カテゴリフィルター + サイドバー）
- [x] `/hunters` ハンター名簿（検索 + 定休日フィルター + レーダーチャート一覧）
- [x] `/login` ログイン（デモモード対応）

## Phase 5: Auth & Database ✅
- [x] Supabase クライアント設定（env未設定時はモックデータで動作）
- [x] SQLマイグレーション作成（`supabase/migrations/001_initial_schema.sql`）
- [x] RLSポリシー設計（examiner以上のみスコア更新可）
- [x] モックデータ（5名のプロフィール + スコア + 5件の投稿）

## Phase 6: Bug Fixes ✅
- [x] ホームページ `'use client'` 追加（イベントハンドラ使用のため）
- [x] CSS `@import` 順序修正
- [x] **重なり問題修正**: `container-type: size` 削除、`cqw/cqh` リベット装飾を簡素化
- [x] ハンター名簿をバーチャートからレーダーチャート表示に変更

## Phase 7: Deploy ✅
- [x] Git初期化 + コミット
- [x] GitHubリポジトリ（ryuji26/car_polish_guild）にプッシュ
- [x] Vercelデプロイ手順の案内

---

## 🔜 今後の作業（未着手）
- [ ] Supabase接続（`.env.local` に URL + ANON_KEY 設定）
- [ ] Supabase Auth 統合（ログイン/サインアップを実際に動作させる）
- [ ] SQLマイグレーション実行（Supabase SQL Editor）
- [ ] Storage バケット作成（投稿画像アップロード先）
- [ ] モックデータからSupabaseリアルデータへの切り替え
- [ ] Master権限による Examiner 任命機能
- [ ] レスポンシブ対応の微調整
- [ ] OGP / ファビコン設定
