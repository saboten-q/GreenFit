import Link from "next/link";
import { Calendar, User, Tag } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ブログ - 植物のある暮らしを楽しむ",
  description: "観葉植物とベランダ菜園に関する最新情報、育て方のコツ、インテリア事例などをお届けします。",
  openGraph: {
    title: "ブログ | GreenFit",
    description: "植物のある暮らしを楽しむための情報をお届け",
    type: "website",
  },
};

// ブログ記事データ（後でデータベースやCMSから取得）
const blogPosts = [
  {
    id: "indoor-plants-2024-trends",
    title: "2024年注目の観葉植物トレンドTOP10",
    excerpt: "今年人気が高まっている観葉植物をランキング形式でご紹介。インテリアトレンドと合わせて解説します。",
    category: "トレンド",
    author: "GreenFit編集部",
    date: "2024-01-15",
    readTime: "8分",
    imageUrl: "/blog/trends-2024.jpg",
    tags: ["トレンド", "インテリア", "初心者向け"],
  },
  {
    id: "small-space-gardening",
    title: "狭い部屋でも諦めない！省スペース植物インテリア術",
    excerpt: "ワンルームや狭い部屋でも植物を楽しむためのアイデアとテクニックをご紹介。縦の空間を活用しよう。",
    category: "インテリア",
    author: "田中緑",
    date: "2024-01-10",
    readTime: "6分",
    imageUrl: "/blog/small-space.jpg",
    tags: ["インテリア", "収納", "アイデア"],
  },
  {
    id: "winter-plant-care",
    title: "冬の植物管理で注意すべき5つのポイント",
    excerpt: "寒い冬を乗り越えるための植物ケア方法。水やり頻度、温度管理、湿度対策などを詳しく解説。",
    category: "育て方",
    author: "山田花子",
    date: "2024-01-05",
    readTime: "10分",
    imageUrl: "/blog/winter-care.jpg",
    tags: ["育て方", "季節", "中級者向け"],
  },
  {
    id: "balcony-harvest-success",
    title: "初めてのベランダ菜園で収穫成功した5つの野菜",
    excerpt: "ベランダ菜園初心者の実体験レポート。失敗から学んだ成功のコツと、おすすめの野菜をご紹介。",
    category: "ベランダ菜園",
    author: "佐藤太郎",
    date: "2024-01-01",
    readTime: "12分",
    imageUrl: "/blog/balcony-harvest.jpg",
    tags: ["ベランダ菜園", "初心者向け", "体験談"],
  },
  {
    id: "plant-styling-tips",
    title: "観葉植物をおしゃれに飾る7つのスタイリングルール",
    excerpt: "インテリアコーディネーターが教える、植物を使った空間演出のコツ。鉢選びから配置まで。",
    category: "インテリア",
    author: "鈴木美咲",
    date: "2023-12-25",
    readTime: "9分",
    imageUrl: "/blog/styling-tips.jpg",
    tags: ["インテリア", "スタイリング", "鉢"],
  },
  {
    id: "rare-plants-guide",
    title: "珍しい観葉植物コレクション - マニア向けガイド",
    excerpt: "一般的な観葉植物に飽きた方へ。個性的で珍しい植物とその育て方を紹介します。",
    category: "植物図鑑",
    author: "GreenFit編集部",
    date: "2023-12-20",
    readTime: "15分",
    imageUrl: "/blog/rare-plants.jpg",
    tags: ["植物図鑑", "上級者向け", "コレクション"],
  },
];

const categories = [
  "すべて",
  "トレンド",
  "育て方",
  "インテリア",
  "ベランダ菜園",
  "植物図鑑",
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ヒーローセクション */}
      <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500">
              GreenFit ブログ
            </h1>
            <p className="text-lg text-gray-700 mb-6">
              植物のある暮らしをもっと楽しく。育て方のコツ、インテリア事例、最新トレンドをお届けします
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* カテゴリフィルター */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className="px-6 py-2 rounded-full border-2 border-emerald-200 hover:border-emerald-500 hover:bg-emerald-50 transition font-medium text-gray-700"
            >
              {category}
            </button>
          ))}
        </div>

        {/* 注目記事 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">注目の記事</h2>
          <Link
            href={`/blog/${blogPosts[0].id}`}
            className="block bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl overflow-hidden border border-emerald-200 hover:shadow-xl transition-all group"
          >
            <div className="grid md:grid-cols-2 gap-6 p-8">
              <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center text-gray-400">
                <span className="text-sm">画像: {blogPosts[0].imageUrl}</span>
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-emerald-600 text-white text-xs rounded-full font-semibold">
                    {blogPosts[0].category}
                  </span>
                  <span className="text-sm text-gray-600 flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {blogPosts[0].date}
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-3 group-hover:text-emerald-600 transition">
                  {blogPosts[0].title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {blogPosts[0].author}
                  </span>
                  <span className="text-emerald-600 font-semibold">
                    続きを読む →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* 記事一覧 */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-800">最新記事</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(1).map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all hover:border-emerald-300 group"
              >
                <div className="bg-gray-200 h-48 flex items-center justify-center text-gray-400 text-sm">
                  画像: {post.imageUrl}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500">{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      {post.author}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {post.date}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ページネーション */}
        <div className="flex justify-center gap-2 mt-12">
          <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-semibold">
            1
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
            2
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
            3
          </button>
        </div>
      </div>
    </div>
  );
}

