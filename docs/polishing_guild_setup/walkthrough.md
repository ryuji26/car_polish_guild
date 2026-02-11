# 研磨ギルド「鏡面への道」 - ウォークスルー

## プロジェクト概要

モンスターハンターのギルド酒場を彷彿とさせる、研磨職人コミュニティプラットフォーム。

| 項目 | 内容 |
|------|------|
| **ローカルパス** | `/Users/ryuji/.gemini/antigravity/scratch/polishing-guild` |
| **GitHub** | [ryuji26/car_polish_guild](https://github.com/ryuji26/car_polish_guild) |
| **技術スタック** | Next.js 16 (App Router) + Tailwind CSS v4 + Recharts + Supabase |
| **開発サーバー** | `npm run dev` → `http://localhost:3000` |
| **デプロイ** | Vercel（GitHubインポートで自動デプロイ） |

---

## デザインシステム

![カラーパレット](/Users/ryuji/.gemini/antigravity/brain/5787dbb2-dfd8-4d48-a796-51bb0297325d/color_palette_1770791240343.png)

- **背景**: 深い焦茶 `#1a0f0a` + ウォルナット `#2d1b0e`
- **アクセント**: 真鍮金 `#c4933f` + 火花オレンジ `#e8731a`
- **テキスト**: 羊皮紙色 `#d4c4a0`
- **装飾**: 金属リベット、羊皮紙テクスチャカード、グロー効果
- **フォント**: Cinzel（見出し）+ Noto Sans JP（本文）

---

## 構築した画面

| ルート | 画面名 | 主要機能 |
|--------|--------|----------|
| `/` | ギルドホール | ヒーロー、3機能カード、ギルドステータス |
| `/guild-card` | ギルドカード | 職人選択、レーダーチャート、定休日編集 |
| `/quest-board` | クエストボード | 投稿フォーム(画像圧縮)、カテゴリフィルター |
| `/hunters` | ハンター名簿 | テキスト検索、定休日フィルター、レーダーチャート一覧 |
| `/login` | ログイン | メール認証UI（デモモード） |

---

## 主要コンポーネント

### レーダーチャート（魔法陣風）
- [RadarChart.tsx](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/components/guild-card/RadarChart.tsx)
- recchartsの`RadarChart`に魔法陣SVGを重ねたカスタムコンポーネント
- ギルドカード画面＆ハンター名簿の両方で使用

### 画像圧縮投稿
- [PostForm.tsx](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/src/components/quest-board/PostForm.tsx)
- `browser-image-compression`で200KB以下に自動圧縮
- 圧縮前後のサイズ・削減率を表示

### 権限管理（RBAC）
- Master👑 / Examiner⚖️ / Member🛡️
- [RLSポリシー](file:///Users/ryuji/.gemini/antigravity/scratch/polishing-guild/supabase/migrations/001_initial_schema.sql): examiner以上のみスコア更新可

---

## 修正履歴

### 重なり問題の修正
**原因**: `.parchment-card` の `container-type: size` が明示的な高さ指定がない場合に要素を崩壊させていた

**修正内容**:
```diff
 .parchment-card {
-  container-type: size;
+  overflow: visible;
 }
```

- `.rivet-corners` の `cqw`/`cqh` 単位を `position: absolute` に変更
- `.rivet-border` の複雑な `box-shadow` 計算を簡素化
- 全装飾pseudo要素に `pointer-events: none` 追加

### ハンター名簿レーダーチャート化
- ミニスキルバーからレーダーチャート表示に変更
- 2カラムグリッドレイアウトに変更

---

## デプロイ状況

- ✅ GitHubプッシュ完了 (`ryuji26/car_polish_guild`)
- ⏳ Vercelデプロイ: [vercel.com](https://vercel.com) でGitHubインポート → Deploy

---

## 今後のステップ

1. **Supabase接続**: `.env.local` に `NEXT_PUBLIC_SUPABASE_URL` と `NEXT_PUBLIC_SUPABASE_ANON_KEY` を設定
2. **マイグレーション実行**: `supabase/migrations/001_initial_schema.sql` をSQL Editorで実行
3. **Auth統合**: ログインページをSupabase Authと接続
4. **Storage**: 投稿画像アップロード用バケット作成
5. **リアルデータ移行**: モックデータからSupabaseへ切り替え
