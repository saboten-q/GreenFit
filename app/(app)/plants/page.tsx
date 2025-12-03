import Link from "next/link";
import { plantDatabase } from "@/lib/plant-database";
import { generateSlug } from "@/lib/plant-content";
import type { Metadata } from "next";
import { Leaf, Sun, Droplet, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "植物図鑑 | Leafit - 全50種類の観葉植物",
  description: "Leafitの植物図鑑。パキラ、モンステラ、ガジュマルなど人気の観葉植物50種類の育て方を詳しく解説。初心者向けから上級者向けまで。",
  keywords: ["観葉植物", "植物図鑑", "育て方", "初心者", "パキラ", "モンステラ", "インテリアグリーン"],
  openGraph: {
    title: "植物図鑑 | Leafit",
    description: "50種類の観葉植物の育て方を詳しく解説",
    type: "website",
  },
};

export default function PlantsPage() {
  // 難易度別にグループ化
  const easyPlants = plantDatabase.filter(p => p.careLevel === "easy");
  const moderatePlants = plantDatabase.filter(p => p.careLevel === "moderate");
  const advancedPlants = plantDatabase.filter(p => p.careLevel === "advanced");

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
            <span className="text-gray-400 mx-2">/</span>
            <Link
              href="/plants/diagnosis"
              className="text-sm text-emerald-600 hover:text-emerald-700 mb-2 inline-block"
            >
              Leafit
            </Link>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 flex items-center">
            <Leaf className="w-10 h-10 mr-3 text-emerald-400" />
            植物図鑑
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            全50種類の観葉植物の育て方を詳しく解説
          </p>
          
          {/* 検索リンク */}
          <Link
            href="/plants/search"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-semibold shadow-lg"
          >
            <Search className="w-5 h-5" />
            植物を検索・フィルター
          </Link>
        </div>

        {/* 初心者向け */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <div className="bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold text-lg mr-3">
              初心者向け
            </div>
            <p className="text-gray-600">
              育てやすく、失敗しにくい植物たち
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {easyPlants.map((plant) => (
              <PlantCard key={plant.name} plant={plant} />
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
              少し手間がかかるが、育てがいのある植物たち
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {moderatePlants.map((plant) => (
              <PlantCard key={plant.name} plant={plant} />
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
              こだわりの栽培を楽しめる植物たち
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {advancedPlants.map((plant) => (
              <PlantCard key={plant.name} plant={plant} />
            ))}
          </div>
        </section>

        {/* フッター */}
        <footer className="mt-16 text-center text-sm text-gray-600">
          <Link
            href="/"
            className="text-lg font-semibold mb-2 text-emerald-600 hover:underline inline-block"
          >
            GreenFit
          </Link>
          <p className="mb-2">
            環境に合う植物なら、管理もラクに。無理なく続くグリーンライフを始めましょう
          </p>
        </footer>
      </div>
    </div>
  );
}

// 植物カード コンポーネント
function PlantCard({ plant }: { plant: typeof plantDatabase[0] }) {
  const slug = generateSlug(plant.name);
  
  // 日照レベルのアイコン
  const getSunlightIcons = (level: number) => {
    const count = level >= 4 ? 3 : level >= 3 ? 2 : 1;
    return Array(count).fill(null).map((_, i) => (
      <Sun key={i} className="w-3 h-3 inline-block" />
    ));
  };

  return (
    <Link
      href={`/plants/${slug}`}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-emerald-500 hover:scale-105 group"
    >
      {plant.imageUrl && (
        <div className="relative w-full h-48 bg-gradient-to-br from-emerald-900/30 to-teal-900/30">
          <img
            src={plant.imageUrl}
            alt={plant.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      )}
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-emerald-600 transition">
            {plant.name}
          </h3>
          <span
            className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ml-2 ${
              plant.careLevel === "easy"
                ? "bg-emerald-600 text-white"
                : plant.careLevel === "moderate"
                ? "bg-amber-600 text-white"
                : "bg-orange-600 text-white"
            }`}
          >
            {plant.careLevel === "easy"
              ? "初心者"
              : plant.careLevel === "moderate"
              ? "中級者"
              : "上級者"}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {plant.description}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center">
            <span className="mr-2 flex items-center">{getSunlightIcons(plant.sunlightLevel)}</span>
            <span>日照レベル {plant.sunlightLevel}</span>
          </div>
          <div className="flex items-center">
            <Droplet className="w-3 h-3 mr-1" />
            {plant.wateringFrequency}
          </div>
        </div>
        
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-600 italic">
            花言葉：{plant.flowerLanguage}
          </p>
        </div>
      </div>
    </Link>
  );
}

