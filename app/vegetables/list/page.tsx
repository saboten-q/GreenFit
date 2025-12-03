import Link from "next/link";
import { vegetables, generateSlug } from "@/lib/vegetable-database";
import type { Metadata } from "next";
import { Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "野菜図鑑 | ベランダ菜園アプリ - 全野菜の育て方",
  description: "ベランダ菜園アプリの野菜図鑑。トマト、ナス、キュウリなど人気の野菜の育て方を詳しく解説。初心者向けから上級者向けまで。",
  keywords: ["野菜", "野菜図鑑", "育て方", "初心者", "トマト", "ナス", "ベランダ菜園"],
  openGraph: {
    title: "野菜図鑑 | ベランダ菜園アプリ",
    description: "全野菜の育て方を詳しく解説",
    type: "website",
  },
};

export default function VegetablesListPage() {
  // 難易度別にグループ化
  const easyVegetables = vegetables.filter(v => v.careLevel === "easy");
  const moderateVegetables = vegetables.filter(v => v.careLevel === "moderate");
  const advancedVegetables = vegetables.filter(v => v.careLevel === "advanced");

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* ヘッダー */}
        <div className="mb-8">
          <div className="mb-3">
            <Link
              href="/"
              className="text-sm text-gray-600 hover:text-gray-800 mb-2 inline-block"
            >
              GreenFit
            </Link>
            <span className="text-gray-500 mx-2">/</span>
            <Link
              href="/vegetables"
              className="text-sm text-green-600 hover:text-green-700 mb-2 inline-block"
            >
              Farmit
            </Link>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 flex items-center">
            <Leaf className="w-10 h-10 mr-3 text-green-500" />
            野菜図鑑
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            全{vegetables.length}種類の野菜の育て方を詳しく解説
          </p>
        </div>

        {/* 初心者向け */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <div className="bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold text-lg mr-3">
              初心者向け
            </div>
            <p className="text-gray-600">
              育てやすく、失敗しにくい野菜たち
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {easyVegetables.map((veg) => (
              <VegetableCard key={veg.name} vegetable={veg} />
            ))}
          </div>
        </section>

        {/* 中級者向け */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <div className="bg-amber-500 text-white px-4 py-2 rounded-lg font-bold text-lg mr-3">
              中級者向け
            </div>
            <p className="text-gray-600">
              少し手間がかかるが、育てがいのある野菜たち
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {moderateVegetables.map((veg) => (
              <VegetableCard key={veg.name} vegetable={veg} />
            ))}
          </div>
        </section>

        {/* 上級者向け */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <div className="bg-orange-500 text-white px-4 py-2 rounded-lg font-bold text-lg mr-3">
              上級者向け
            </div>
            <p className="text-gray-600">
              こだわりの栽培を楽しめる野菜たち
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {advancedVegetables.map((veg) => (
              <VegetableCard key={veg.name} vegetable={veg} />
            ))}
          </div>
        </section>

        {/* フッター */}
        <footer className="mt-16 text-center text-sm text-gray-600">
          <Link
            href="/"
            className="text-lg font-semibold mb-2 text-green-600 hover:underline inline-block"
          >
            GreenFit
          </Link>
          <p className="mb-2">
            環境に合う野菜なら、管理もラクに。無理なく続くベランダ菜園を始めましょう
          </p>
        </footer>
      </div>
    </div>
  );
}

// 野菜カード コンポーネント
function VegetableCard({ vegetable }: { vegetable: typeof vegetables[0] }) {
  const slug = generateSlug(vegetable.name);
  
  const seasonLabels: Record<string, string> = {
    spring: "春",
    summer: "夏",
    autumn: "秋",
    winter: "冬",
  };

  return (
    <Link
      href={`/vegetables/${slug}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-green-500 hover:scale-105 group"
    >
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-green-600 transition">
            {vegetable.name}
          </h3>
          <span
            className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ml-2 ${
              vegetable.careLevel === "easy"
                ? "bg-emerald-600 text-white"
                : vegetable.careLevel === "moderate"
                ? "bg-amber-600 text-white"
                : "bg-orange-600 text-white"
            }`}
          >
            {vegetable.careLevel === "easy"
              ? "初心者"
              : vegetable.careLevel === "moderate"
              ? "中級者"
              : "上級者"}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {vegetable.description}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-600">
          <div>
            <span>日当たり: {vegetable.minSunlight}〜{vegetable.maxSunlight}時間</span>
          </div>
          <div>
            {vegetable.seasons.map(s => seasonLabels[s]).join("・")}
          </div>
        </div>
      </div>
    </Link>
  );
}

