"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, X } from "lucide-react";
import { plantDatabase } from "@/lib/plant-database";
import { generateSlug } from "@/lib/plant-content";

type SunlightLevel = 1 | 2 | 3 | 4 | 5;
type CareLevel = "easy" | "moderate" | "challenging";

export default function PlantSearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSunlight, setSelectedSunlight] = useState<SunlightLevel | null>(null);
  const [selectedCareLevel, setSelectedCareLevel] = useState<CareLevel | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // フィルタリングとロジック
  const filteredPlants = useMemo(() => {
    return plantDatabase.filter((plant) => {
      // 検索クエリでフィルタ
      const matchesSearch = searchQuery === "" || 
        plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.description.toLowerCase().includes(searchQuery.toLowerCase());

      // 日照レベルでフィルタ
      const matchesSunlight = selectedSunlight === null || 
        plant.minSunlight <= selectedSunlight && plant.maxSunlight >= selectedSunlight;

      // 育てやすさでフィルタ
      const matchesCareLevel = selectedCareLevel === null || 
        plant.careLevel === selectedCareLevel;

      return matchesSearch && matchesSunlight && matchesCareLevel;
    });
  }, [searchQuery, selectedSunlight, selectedCareLevel]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedSunlight(null);
    setSelectedCareLevel(null);
  };

  const hasActiveFilters = searchQuery !== "" || selectedSunlight !== null || selectedCareLevel !== null;

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-4 transition"
          >
            ← ホームに戻る
          </Link>
          <h1 className="text-4xl md:text-5xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400">
            観葉植物を探す
          </h1>
          <p className="text-gray-600 text-lg">
            50種類以上の植物から、条件に合ったものを探せます
          </p>
        </div>

        {/* 検索バー */}
        <div className="mb-6">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="植物名で検索（例: ポトス、モンステラ）"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none text-lg"
            />
          </div>
        </div>

        {/* フィルターボタン */}
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition font-semibold"
          >
            <Filter className="w-5 h-5" />
            フィルター
            {hasActiveFilters && (
              <span className="bg-emerald-600 text-white px-2 py-0.5 rounded-full text-xs">
                適用中
              </span>
            )}
          </button>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition"
            >
              <X className="w-4 h-4" />
              フィルターをクリア
            </button>
          )}

          <div className="text-gray-600 font-medium">
            {filteredPlants.length}件の植物が見つかりました
          </div>
        </div>

        {/* フィルターパネル */}
        {showFilters && (
          <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
            <div className="grid md:grid-cols-2 gap-6">
              {/* 日照レベル */}
              <div>
                <h3 className="font-bold text-gray-800 mb-3">日照レベル</h3>
                <div className="space-y-2">
                  {[
                    { level: 5 as SunlightLevel, label: "とても明るい（直射日光）" },
                    { level: 4 as SunlightLevel, label: "明るい" },
                    { level: 3 as SunlightLevel, label: "普通" },
                    { level: 2 as SunlightLevel, label: "やや暗い" },
                    { level: 1 as SunlightLevel, label: "暗い" },
                  ].map(({ level, label }) => (
                    <button
                      key={level}
                      onClick={() => setSelectedSunlight(selectedSunlight === level ? null : level)}
                      className={`w-full px-4 py-2 rounded-lg text-left transition ${
                        selectedSunlight === level
                          ? "bg-emerald-600 text-white"
                          : "bg-white border border-gray-200 hover:border-emerald-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 育てやすさ */}
              <div>
                <h3 className="font-bold text-gray-800 mb-3">育てやすさ</h3>
                <div className="space-y-2">
                  {[
                    { level: "easy" as CareLevel, label: "初心者向け", color: "emerald" },
                    { level: "moderate" as CareLevel, label: "中級者向け", color: "amber" },
                    { level: "challenging" as CareLevel, label: "上級者向け", color: "orange" },
                  ].map(({ level, label, color }) => (
                    <button
                      key={level}
                      onClick={() => setSelectedCareLevel(selectedCareLevel === level ? null : level)}
                      className={`w-full px-4 py-2 rounded-lg text-left transition ${
                        selectedCareLevel === level
                          ? `bg-${color}-600 text-white`
                          : "bg-white border border-gray-200 hover:border-emerald-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 結果表示 */}
        {filteredPlants.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-500 mb-4">
              条件に合う植物が見つかりませんでした
            </p>
            <button
              onClick={clearFilters}
              className="text-emerald-600 hover:text-emerald-700 font-semibold"
            >
              フィルターをクリアして再検索
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlants.map((plant) => (
              <Link
                key={plant.name}
                href={`/plants/${generateSlug(plant.name)}`}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all hover:border-emerald-300 group"
              >
                {plant.imageUrl ? (
                  <div className="h-48 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400 text-sm">画像: {plant.imageUrl}</span>
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
                    <span className="text-6xl">🌿</span>
                  </div>
                )}
                
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-800 group-hover:text-emerald-600 transition">
                      {plant.name}
                    </h3>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        plant.careLevel === "easy"
                          ? "bg-emerald-100 text-emerald-700"
                          : plant.careLevel === "moderate"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {plant.careLevel === "easy"
                        ? "初心者"
                        : plant.careLevel === "moderate"
                        ? "中級"
                        : "上級"}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {plant.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>日照: {plant.minSunlight}-{plant.maxSunlight}</span>
                    <span className="text-emerald-600 font-semibold">詳しく見る →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

