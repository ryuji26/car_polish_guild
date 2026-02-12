# 協賛企業広告ページの追加

研磨ギルド「鏡面への道」に協賛企業の広告一覧ページを追加する。企業は自社の広告枠のみ編集可能、掲載順は管理者のみ変更可能。今回はモックアップとして実装する。

---

## 要件まとめ

| 項目 | 内容 |
|------|------|
| 一般ユーザー | 無料。ハンター名簿に表示される |
| 協賛企業 | 課金アカウント。ハンター名簿には**非公開**、レーダーチャート不要 |
| ナビゲーション | ヘッダーに「協賛企業」タブを追加 |
| 広告一覧 | `/sponsors` ページで広告をカード形式で一覧表示 |
| 掲載順管理 | 管理者のみ順番変更可能（`display_order`フィールド） |
| 広告編集 | 企業は自社の広告枠のみ編集可能 |

---

## 変更対象

### 型定義

#### [MODIFY] [types.ts](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/lib/supabase/types.ts)

- `Profile.role` に `'sponsor'` を追加
- `Sponsor` インターフェースを新規追加:

```typescript
export interface Sponsor {
  id: string;
  user_id: string;          // Profile.id への紐付け
  company_name: string;
  logo_url: string | null;
  website_url: string | null;
  description: string;
  ad_image_url: string | null;
  plan: 'gold' | 'silver' | 'bronze';
  display_order: number;    // 管理者のみ変更可能
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
```

---

### モックデータ

#### [MODIFY] [mock-data.ts](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/lib/mock-data.ts)

- 協賛企業用プロフィール3件を追加（`role: 'sponsor'`）
- `mockSponsors: Sponsor[]` を追加（3社分のモック広告データ）
- 既存の `mockProfiles` から `sponsor` ロールを専用フィルターで除外するヘルパーを追加

---

### ナビゲーション

#### [MODIFY] [GuildHeader.tsx](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/components/layout/GuildHeader.tsx)

- `navItems` に `{ href: '/sponsors', label: '協賛企業', icon: '🏢' }` を追加

---

### 新規コンポーネント

#### [NEW] [SponsorCard.tsx](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/components/sponsors/SponsorCard.tsx)

広告カード。ギルド世界観に合わせたデザインで以下を表示:
- 企業ロゴ（プレースホルダー付き）
- 企業名・説明文
- プランバッジ（Gold🥇 / Silver🥈 / Bronze🥉）
- 広告バナー画像エリア
- Webサイトリンクボタン
- 企業オーナーのみ表示する「編集」ボタン（モック）

#### [NEW] [SponsorOrderAdmin.tsx](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/components/sponsors/SponsorOrderAdmin.tsx)

管理者用の掲載順変更パネル（モック）:
- ドラッグ＆ドロップ風のUI（上下矢印ボタンで順番移動）
- `master` ロールの場合のみ表示

---

### 新規ページ

#### [NEW] [page.tsx](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/app/sponsors/page.tsx)

`/sponsors` ページ:
- ページヘッダー（「🏢 協賛企業」）
- 広告カードのグリッド一覧（`display_order` 順）
- サイドバーに協賛プラン説明
- 管理者の場合は掲載順管理パネルを表示

---

### ハンター名簿の修正

#### [MODIFY] [page.tsx](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/app/hunters/page.tsx)

- `mockProfiles` から `role === 'sponsor'` を除外してハンター名簿に表示しないようにする

---

### CSS追加

#### [MODIFY] [globals.css](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/app/globals.css)

- 協賛プランバッジのCSS（`.badge-gold`, `.badge-silver`, `.badge-bronze`）を追加

---

## 検証計画

### ブラウザ確認

1. `cd /Users/ryuji/.gemini/antigravity/scratch/polishing-guild && npm run dev` で開発サーバーを起動
2. ブラウザツールで以下を確認:
   - ヘッダーに「協賛企業」タブが表示される
   - `/sponsors` で広告カードが3枚表示される
   - カードにプランバッジ、企業名、説明、リンクが正しく表示
   - `/hunters` に協賛企業アカウントが**表示されない**
   - ページ全体がギルドの世界観に合ったデザインである

### ビルド確認

```bash
cd /Users/ryuji/.gemini/antigravity/scratch/polishing-guild && npm run build
```

TypeScriptエラーやビルドエラーがないことを確認する。
