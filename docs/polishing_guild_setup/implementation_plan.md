# 研磨ギルド「鏡面への道」 - 実装計画書

フルスタックWebアプリケーション：モンスターハンターのギルド酒場を彷彿とさせる、職人コミュニティプラットフォーム。

---

## カラーパレット & デザインシステム

![Color Palette](/Users/ryuji/.gemini/antigravity/brain/5787dbb2-dfd8-4d48-a796-51bb0297325d/color_palette_1770791240343.png)

### カラートークン

| 用途 | トークン名 | HEX | 説明 |
|------|-----------|------|------|
| **Background** | `guild-dark` | `#1a0f0a` | メイン背景（深い焦茶） |
| **Surface** | `guild-wood` | `#2d1b0e` | カード・パネル背景（ウォルナット材） |
| **Primary** | `guild-brass` | `#c4933f` | 見出し・アクセント（真鍮金） |
| **Accent** | `guild-ember` | `#e8731a` | ボタン・ホバー（火花オレンジ） |
| **Danger** | `guild-fire` | `#ff4d00` | 警告・削除（鍛冶の炎） |
| **Text Primary** | `guild-parchment` | `#d4c4a0` | 本文テキスト（羊皮紙色） |
| **Text Muted** | `guild-stone` | `#6b6460` | 補助テキスト（風化した石） |
| **Border** | `guild-iron` | `#3a3632` | 枠線・セパレーター（鉄色） |
| **Metallic** | `guild-silver` | `#8a8580` | メタル装飾（古銀） |
| **Alert** | `guild-blood` | `#8b1a1a` | エラー・危険（血赤） |

### タイポグラフィ
- **見出し**: `Cinzel` (Google Fonts) — 中世風のセリフ書体
- **本文**: `Noto Sans JP` — 日本語対応の読みやすいサンセリフ

### UI意匠
- **ボタン**: 金属質感グラデーション + リベット装飾（CSS box-shadow + border-image）
- **カード**: 羊皮紙テクスチャ背景 + 四隅の金属コーナー装飾
- **枠線**: 二重線 + 鉄リベットのドット模様
- **ホバー効果**: 鍛冶の火花パーティクルアニメーション

---

## Supabase テーブル設計

### `profiles` テーブル（ユーザー情報）
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  hunter_name TEXT NOT NULL,
  title TEXT DEFAULT '見習い研磨師',
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('master', 'examiner', 'member')),
  regular_holidays TEXT[] DEFAULT '{}',  -- ['monday','tuesday',...]
  bio TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### `scores` テーブル（技術スコア）
```sql
CREATE TABLE scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  skill_a INT NOT NULL DEFAULT 1 CHECK (skill_a BETWEEN 1 AND 5),  -- 項目A
  skill_b INT NOT NULL DEFAULT 1 CHECK (skill_b BETWEEN 1 AND 5),  -- 項目B
  skill_c INT NOT NULL DEFAULT 1 CHECK (skill_c BETWEEN 1 AND 5),  -- 項目C
  skill_d INT NOT NULL DEFAULT 1 CHECK (skill_d BETWEEN 1 AND 5),  -- 項目D
  skill_e INT NOT NULL DEFAULT 1 CHECK (skill_e BETWEEN 1 AND 5),  -- 項目E
  evaluated_by UUID REFERENCES profiles(id),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);
```

### `posts` テーブル（クエストボード投稿）
```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('help', 'event', 'tech', 'chat')),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### RLS ポリシー
```sql
-- profiles: 全員読み取り可、本人のみ更新可
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- scores: 全員読み取り可、examiner/master のみ更新可
ALTER TABLE scores ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Scores are viewable by everyone" ON scores FOR SELECT USING (true);
CREATE POLICY "Examiners can update scores" ON scores FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('master', 'examiner'))
);
CREATE POLICY "Examiners can insert scores" ON scores FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('master', 'examiner'))
);

-- posts: 全員読み取り可、認証済みユーザーが投稿可、本人のみ更新/削除可
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Posts are viewable by everyone" ON posts FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create posts" ON posts FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Users can update own posts" ON posts FOR UPDATE USING (auth.uid() = author_id);
CREATE POLICY "Users can delete own posts" ON posts FOR DELETE USING (auth.uid() = author_id);
```

---

## Proposed Changes

### プロジェクト構造

```
polishing-guild/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # ルートレイアウト（ギルド酒場風フレーム）
│   │   ├── page.tsx            # トップ（ギルドホール）
│   │   ├── guild-card/
│   │   │   └── page.tsx        # ギルドカード（プロフィール + レーダーチャート）
│   │   ├── quest-board/
│   │   │   └── page.tsx        # クエストボード（掲示板）
│   │   ├── hunters/
│   │   │   └── page.tsx        # ハンター名簿（検索）
│   │   ├── login/
│   │   │   └── page.tsx        # ログイン画面
│   │   └── globals.css         # グローバルスタイル
│   ├── components/
│   │   ├── layout/
│   │   │   ├── GuildHeader.tsx  # ギルドヘッダー（紋章 + ナビ）
│   │   │   ├── GuildSidebar.tsx # サイドバー
│   │   │   └── GuildFooter.tsx  # フッター
│   │   ├── guild-card/
│   │   │   ├── RadarChart.tsx   # 魔法陣レーダーチャート
│   │   │   ├── ProfileCard.tsx  # プロフィールカード
│   │   │   └── HolidaySelector.tsx # 定休日セレクター
│   │   ├── quest-board/
│   │   │   ├── PostCard.tsx     # 投稿カード
│   │   │   ├── PostForm.tsx     # 投稿フォーム（画像圧縮含む）
│   │   │   └── CategoryFilter.tsx # カテゴリフィルター
│   │   ├── hunters/
│   │   │   ├── HunterList.tsx   # ハンター一覧
│   │   │   └── HunterFilter.tsx # フィルター
│   │   └── ui/
│   │       ├── GuildButton.tsx  # リベット付きボタン
│   │       ├── GuildCard.tsx    # 羊皮紙風カード
│   │       ├── GuildBadge.tsx   # 役職バッジ
│   │       └── RivetBorder.tsx  # リベット枠線
│   └── lib/
│       ├── supabase/
│       │   ├── client.ts        # Supabaseクライアント
│       │   ├── server.ts        # サーバーサイドクライアント
│       │   └── types.ts         # 型定義
│       ├── image-compression.ts # 画像圧縮ユーティリティ
│       └── constants.ts         # 定数（カテゴリ一覧など）
├── public/
│   └── textures/               # テクスチャ画像（CSS生成）
├── tailwind.config.ts
└── package.json
```

### 主要コンポーネント

#### [NEW] `src/components/guild-card/RadarChart.tsx`
- recchartsの`RadarChart`をカスタマイズ
- 背景に魔法陣サークル（SVG）を描画
- アンバー/ゴールドのグロー効果
- 5点スキル表示（項目A〜E）

#### [NEW] `src/components/quest-board/PostForm.tsx`
- `browser-image-compression`を使用した画像リサイズ
- 最大ファイルサイズ: 200KB
- 最大解像度: 1200px
- カテゴリ選択UIつき

#### [NEW] `src/components/ui/GuildButton.tsx`
- 金属グラデーション背景
- 四隅にリベットドット装飾
- ホバー時に火花エフェクト（CSS animation）

---

## User Review Required

> [!IMPORTANT]
> **Supabase接続情報**: 実装にはSupabaseプロジェクトのURLとAnon Keyが必要です。`.env.local`にて設定していただく想定です。今回はモックデータで動作確認ができるよう、Supabase未接続でも閲覧可能な状態で構築します。

> [!WARNING]
> **Tailwind CSS**: ユーザーの要件に基づき Tailwind CSS を使用します（通常はVanilla CSSを推奨しますが、明示的なリクエストのため）。

---

## Verification Plan

### Automated Tests
- `npm run build` でビルドエラーがないことを確認
- `npm run dev` で開発サーバー起動を確認

### Manual Verification
- ブラウザでの全画面表示確認
- レーダーチャートの表示確認
- クエストボード投稿フローの確認
- ハンター名簿フィルタリングの動作確認
- レスポンシブ表示の確認
