# GreenFit - アーキテクチャドキュメント

## 📁 プロジェクト構造

```
amt/
├── app/
│   ├── (marketing)/              # マーケティング・LP用ルートグループ
│   │   ├── layout.tsx            # ヘッダー・フッター付きレイアウト
│   │   ├── page.tsx              # トップページ
│   │   ├── about/                # サービス紹介
│   │   │   └── page.tsx
│   │   ├── guides/               # 育て方ガイド
│   │   │   └── page.tsx
│   │   ├── blog/                 # ブログ
│   │   │   └── page.tsx
│   │   └── case-studies/         # 活用事例（将来実装）
│   │
│   ├── (app)/                    # アプリ機能用ルートグループ
│   │   ├── layout.tsx            # シンプルなレイアウト
│   │   ├── plants/
│   │   │   ├── page.tsx          # 植物一覧
│   │   │   ├── diagnosis/        # 診断機能
│   │   │   │   └── page.tsx
│   │   │   ├── search/           # 検索・フィルター
│   │   │   │   └── page.tsx
│   │   │   └── [slug]/           # 植物詳細
│   │   │       └── page.tsx
│   │   └── vegetables/
│   │       ├── page.tsx          # 野菜診断
│   │       ├── list/             # 野菜一覧
│   │       │   └── page.tsx
│   │       └── [slug]/           # 野菜詳細
│   │           └── page.tsx
│   │
│   ├── api/                      # API ルート
│   │   └── rakuten-products/
│   │       └── route.ts
│   │
│   ├── layout.tsx                # ルートレイアウト
│   ├── globals.css               # グローバルスタイル
│   ├── sitemap.ts                # サイトマップ生成
│   └── robots.ts                 # robots.txt生成
│
├── components/                   # 共通コンポーネント
│   ├── AffiliateLink.tsx
│   ├── RakutenInlineProducts.tsx
│   ├── RakutenProductsSection.tsx
│   ├── ShareButtons.tsx          # SNSシェアボタン
│   └── StructuredData.tsx        # JSON-LD構造化データ
│
├── lib/                          # ビジネスロジック・ユーティリティ
│   ├── diagnosis-engine.ts       # 診断ロジック
│   ├── plant-content.ts          # 植物コンテンツ生成
│   ├── plant-database.ts         # 植物データベース
│   ├── vegetable-content.ts
│   ├── vegetable-database.ts
│   └── vegetable-simulator-data.ts
│
├── types/                        # TypeScript型定義
│   └── plant-diagnosis.ts
│
├── public/                       # 静的ファイル（画像など）
│   ├── og-image.png              # OGP画像
│   ├── twitter-image.png
│   └── favicon.ico
│
└── next.config.js                # Next.js設定
```

## 🎯 ルートグループの役割

### (marketing) グループ
- **目的**: SEO、コンテンツマーケティング、ランディングページ
- **レイアウト**: ヘッダー・フッター付き
- **ページ**:
  - `/` - トップページ（ヒーロー、実績、FAQ、CTA）
  - `/about` - サービス紹介
  - `/guides` - 育て方ガイド一覧
  - `/blog` - ブログ一覧
  - `/case-studies` - 活用事例（将来）

### (app) グループ
- **目的**: アプリケーション機能
- **レイアウト**: シンプル（各ページが独自のUIを持つ）
- **ページ**:
  - `/plants/*` - 観葉植物関連機能
  - `/vegetables/*` - ベランダ菜園関連機能

## 📊 SEO対策

### 1. メタデータ
- 全ページに最適化されたtitle、description、keywords
- OpenGraph、Twitter Cardメタタグ
- canonicalURL設定

### 2. 構造化データ（JSON-LD）
- `WebsiteStructuredData` - サイト全体の情報
- `BreadcrumbStructuredData` - パンくずリスト
- `PlantArticleStructuredData` - 記事スキーマ
- `PlantProductStructuredData` - 商品スキーマ
- `FAQStructuredData` - FAQ
- `HowToStructuredData` - ハウツー
- `BlogPostStructuredData` - ブログ記事

### 3. サイトマップとrobots.txt
- 動的サイトマップ生成（`/sitemap.xml`）
- 全ページ、植物詳細、野菜詳細を自動登録
- robots.txt設定（`/robots.txt`）

### 4. パフォーマンス最適化
- Next.js 14 App Router使用
- 静的生成（SSG）での高速表示
- 画像最適化（next/image）

## 🚀 主要機能

### 1. 診断機能
- **観葉植物診断** (`/plants/diagnosis`)
  - 部屋の環境（方角、窓サイズ、距離）を入力
  - 日照スコアを計算
  - 最適な植物を3-5個提案
  
- **ベランダ菜園診断** (`/vegetables`)
  - ベランダの日当たりと季節を考慮
  - 育てられる野菜を提案

### 2. 検索・フィルター機能
- **植物検索** (`/plants/search`)
  - キーワード検索
  - 日照レベルでフィルター
  - 育てやすさでフィルター
  - リアルタイム結果表示

### 3. コンテンツページ
- **植物詳細** (`/plants/[slug]`)
  - 詳しい育て方ガイド
  - FAQ
  - 購入リンク（楽天アフィリエイト）
  - SNSシェアボタン
  
- **ガイド・ブログ**
  - 育て方のコツ
  - トレンド情報
  - 活用事例

### 4. SNSシェア機能
- Twitter、Facebook、LINEシェア
- URLコピー
- ネイティブシェア（モバイル）

## 📈 拡張予定

### Phase 2（3-6ヶ月）
- [ ] ブログ記事の充実（CMS導入検討）
- [ ] ガイド記事の動的ページ化
- [ ] カテゴリー別ランディングページ
- [ ] ユーザーレビュー機能
- [ ] お気に入り機能（LocalStorage）

### Phase 3（6ヶ月以降）
- [ ] ユーザー投稿ギャラリー
- [ ] Q&Aコミュニティ
- [ ] 会員登録・ログイン機能
- [ ] 栽培記録機能
- [ ] プッシュ通知（水やりリマインダー）

## 🛠️ 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **アイコン**: Lucide React
- **ホスティング**: Vercel（推奨）
- **分析**: Google Analytics（設定済み）

## 📝 開発ガイドライン

### コーディング規約
- コンポーネントはPascalCase
- ファイル名はkebab-case（例: `share-buttons.tsx`）
- TypeScript strict mode使用
- ESLint、Prettierでコード品質担保

### ディレクトリ命名
- `(marketing)`, `(app)` - ルートグループ（URLには含まれない）
- `[slug]` - 動的ルート
- 通常のフォルダ - URLパスに含まれる

### メタデータ設定
各ページに`generateMetadata`関数を実装し、適切なSEOメタデータを設定する。

### 構造化データ
`components/StructuredData.tsx`のコンポーネントを使用して、適切なJSON-LDを埋め込む。

## 🔗 重要なURL

- トップ: `/`
- 観葉植物診断: `/plants/diagnosis`
- 植物検索: `/plants/search`
- 植物図鑑: `/plants`
- ベランダ菜園: `/vegetables`
- ガイド: `/guides`
- ブログ: `/blog`
- About: `/about`

## 📞 お問い合わせ

プロジェクトに関する質問は、開発チームまでお願いします。

