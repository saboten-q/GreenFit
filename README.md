# 🌱 ベランダ菜園診断アプリ

ベランダ菜園向けの日当たり診断とコストシミュレーターアプリです。Amazonと楽天のアフィリエイトプログラムに対応しています。

## 機能

### 1. 日当たり×方角診断
- ベランダの方角から推定日当たり時間を計算
- 日当たり時間に応じて育てられる野菜を提案
- トマトなどの果菜類から、レタスなどの葉物野菜まで対応

### 2. コスト vs 収穫量シミュレーター
- 初期コスト（種/苗、土、肥料、プランターなど）を入力
- 収穫量と単価から総収益を計算
- 利益とROI（投資対効果）を可視化
- グラフでコスト・収益・利益を比較表示

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **グラフ**: Recharts
- **デプロイ**: Vercel（推奨）

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.local`ファイルを作成し、以下の環境変数を設定してください：

```bash
# .env.exampleをコピーして.env.localを作成
cp .env.example .env.local
```

`.env.local`ファイルを編集して、実際の値を設定してください：

```env
# 楽天API設定（必須）
RAKUTEN_APP_ID=your-rakuten-app-id

# 楽天アフィリエイトID（オプション）
RAKUTEN_AFFILIATE_ID=your-rakuten-affiliate-id

# Amazonアソシエイトタグ（オプション）
NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG=your-amazon-associate-tag

# 楽天アフィリエイトID（クライアントサイド用、オプション）
NEXT_PUBLIC_RAKUTEN_AFFILIATE_ID=your-rakuten-affiliate-id
```

**重要**: `.env.local`ファイルはGitにコミットされません。個人情報やAPIキーは絶対にコミットしないでください。

### 3. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## アフィリエイト設定

### Amazonアソシエイト

1. [Amazonアソシエイト](https://affiliate.amazon.co.jp/)に登録
2. アソシエイトタグを取得
3. `.env.local`に`NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG`を設定

### 楽天API・アフィリエイト

1. **楽天APIアプリケーションID（必須）**
   - [楽天ウェブサービス](https://webservice.rakuten.co.jp/)に登録
   - アプリケーションIDを取得
   - `.env.local`に`RAKUTEN_APP_ID`を設定

2. **楽天アフィリエイトID（オプション）**
   - [楽天アフィリエイト](https://affiliate.rakuten.co.jp/)に登録
   - アフィリエイトIDを取得
   - `.env.local`に`RAKUTEN_AFFILIATE_ID`と`NEXT_PUBLIC_RAKUTEN_AFFILIATE_ID`を設定

## デプロイ

### Vercelへのデプロイ

1. [Vercel](https://vercel.com/)にアカウントを作成
2. GitHubリポジトリを接続
3. **環境変数を設定**（重要）
   - Vercelのダッシュボードで「Settings」→「Environment Variables」を開く
   - 以下の環境変数を設定：
     - `RAKUTEN_APP_ID`（必須）
     - `RAKUTEN_AFFILIATE_ID`（オプション）
     - `NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG`（オプション）
     - `NEXT_PUBLIC_RAKUTEN_AFFILIATE_ID`（オプション）
4. デプロイ

```bash
npm run build
```

## カスタマイズ

### 野菜データの追加

`app/diagnosis/page.tsx`の`vegetables`配列に新しい野菜を追加できます：

```typescript
{
  name: "野菜名",
  minSunlight: 最小日当たり時間,
  maxSunlight: 最大日当たり時間,
  description: "説明",
  amazonAsin: "ASINコード",
  rakutenKeyword: "検索キーワード",
}
```

### アフィリエイトリンクの追加

`components/AffiliateLink.tsx`を使用して、任意の場所にアフィリエイトリンクを追加できます。

## 収益化のヒント

1. **SEO対策**: メタタグやOGPタグを最適化
2. **コンテンツ追加**: 野菜の育て方記事を追加
3. **SNS連携**: TwitterやInstagramでシェア機能を追加
4. **広告配置**: Google AdSenseなどの広告を追加

## ライセンス

MIT License



