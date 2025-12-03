import Link from "next/link";
import { BookOpen, Sprout, Lightbulb, Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "育て方ガイド - 初心者から上級者まで",
  description: "観葉植物とベランダ菜園の育て方を詳しく解説。初心者向けの基礎知識から、上級者向けのテクニックまで幅広くカバー。",
  openGraph: {
    title: "育て方ガイド | GreenFit",
    description: "観葉植物とベランダ菜園の育て方を詳しく解説",
    type: "website",
  },
};

// ガイド記事データ（後でデータベースやCMSから取得）
const guides = [
  {
    id: "beginner-houseplants",
    title: "初心者でも失敗しない観葉植物の育て方",
    description: "観葉植物を初めて育てる方向けの基本ガイド。水やり、置き場所、肥料の基本を解説。",
    category: "初心者向け",
    icon: <Sprout className="w-6 h-6" />,
    level: "beginner",
    readTime: "5分",
  },
  {
    id: "sunlight-guide",
    title: "日当たり診断の見方と活用法",
    description: "GreenFitの診断結果を最大限活用するためのガイド。日照レベルの意味を詳しく解説。",
    category: "基礎知識",
    icon: <Lightbulb className="w-6 h-6" />,
    level: "beginner",
    readTime: "7分",
  },
  {
    id: "watering-schedule",
    title: "季節別の水やりスケジュール完全ガイド",
    description: "春夏秋冬それぞれの水やり頻度と量を植物別に解説。失敗しないコツを伝授。",
    category: "中級者向け",
    icon: <BookOpen className="w-6 h-6" />,
    level: "intermediate",
    readTime: "10分",
  },
  {
    id: "balcony-garden-setup",
    title: "ベランダ菜園の始め方 - 完全ガイド",
    description: "ベランダで野菜を育てるための準備から収穫まで。必要な道具と初期投資を解説。",
    category: "初心者向け",
    icon: <Sprout className="w-6 h-6" />,
    level: "beginner",
    readTime: "12分",
  },
  {
    id: "pest-management",
    title: "害虫・病気対策の完全マニュアル",
    description: "よくある害虫と病気の見分け方、予防法、対処法を写真付きで解説。",
    category: "上級者向け",
    icon: <Lightbulb className="w-6 h-6" />,
    level: "advanced",
    readTime: "15分",
  },
  {
    id: "propagation-techniques",
    title: "挿し木・株分けで植物を増やす方法",
    description: "観葉植物の繁殖テクニック。成功率を上げるコツとタイミングを解説。",
    category: "上級者向け",
    icon: <Users className="w-6 h-6" />,
    level: "advanced",
    readTime: "20分",
  },
];

const categories = [
  { name: "すべて", value: "all" },
  { name: "初心者向け", value: "beginner" },
  { name: "中級者向け", value: "intermediate" },
  { name: "上級者向け", value: "advanced" },
];

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ヒーローセクション */}
      <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500">
              育て方ガイド
            </h1>
            <p className="text-lg text-gray-700 mb-6">
              初心者から上級者まで、植物を育てるすべての人のための実践的なガイド集
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* カテゴリフィルター */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category.value}
              className="px-6 py-2 rounded-full border-2 border-emerald-200 hover:border-emerald-500 hover:bg-emerald-50 transition font-medium text-gray-700"
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* ガイド一覧 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {guides.map((guide) => (
            <Link
              key={guide.id}
              href={`/guides/${guide.id}`}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all hover:border-emerald-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-emerald-100 rounded-lg text-emerald-600 group-hover:bg-emerald-200 transition">
                  {guide.icon}
                </div>
                <span className="text-xs text-gray-500">{guide.readTime}</span>
              </div>
              
              <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full mb-3">
                {guide.category}
              </span>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-emerald-600 transition">
                {guide.title}
              </h3>
              
              <p className="text-gray-600 text-sm leading-relaxed">
                {guide.description}
              </p>

              <div className="mt-4 text-emerald-600 font-semibold text-sm flex items-center">
                読む →
              </div>
            </Link>
          ))}
        </div>

        {/* CTA セクション */}
        <div className="mt-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-8 text-center text-white max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            まずはあなたの環境に合った植物を見つけよう
          </h2>
          <p className="text-emerald-50 mb-6">
            簡単3ステップの診断で、育てやすい植物をご提案します
          </p>
          <Link
            href="/plants/diagnosis"
            className="inline-block bg-white text-emerald-600 px-8 py-3 rounded-lg font-bold hover:bg-emerald-50 transition"
          >
            診断を始める
          </Link>
        </div>
      </div>
    </div>
  );
}

