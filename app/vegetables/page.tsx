"use client";

import { useState } from "react";
import Link from "next/link";
import { AffiliateLink } from "@/components/AffiliateLink";
import { vegetables, generateSlug } from "@/lib/vegetable-database";
import type { Vegetable } from "@/lib/vegetable-database";
import { MapPin, Sparkles, Sprout, Leaf, Clock, Lightbulb, Home as HomeIcon, BookOpen } from "lucide-react";

type Direction = "north" | "northeast" | "east" | "southeast" | "south" | "southwest" | "west" | "northwest";

type Season = "spring" | "summer" | "autumn" | "winter";

const seasonLabels: Record<Season, string> = {
  spring: "春",
  summer: "夏",
  autumn: "秋",
  winter: "冬",
};

const directionLabels: Record<Direction, string> = {
  north: "北",
  northeast: "北東",
  east: "東",
  southeast: "南東",
  south: "南",
  southwest: "南西",
  west: "西",
  northwest: "北西",
};

const directionSunlight: Record<Direction, { min: number; max: number }> = {
  north: { min: 2, max: 4 },
  northeast: { min: 3, max: 5 },
  east: { min: 4, max: 6 },
  southeast: { min: 5, max: 7 },
  south: { min: 6, max: 8 },
  southwest: { min: 5, max: 7 },
  west: { min: 4, max: 6 },
  northwest: { min: 3, max: 5 },
};

interface ObstructionSettings {
  hasHighBuilding: boolean; // 前に高い建物がある
  hasFence: boolean; // 柵で日光が入りづらい
  floorLevel: number; // ベランダの階数（1階=1, 2階=2...）
  buildingHeight: "low" | "medium" | "high"; // 周囲の建物の高さ（低い/中程度/高い）
}

export default function VegetablesDiagnosisPage() {
  const [direction, setDirection] = useState<Direction | "">("");
  const [season, setSeason] = useState<Season>("spring");
  const [useCustom, setUseCustom] = useState(false);
  const [customSunlight, setCustomSunlight] = useState<number>(6);
  const [isObstructionOpen, setIsObstructionOpen] = useState(false);
  const [obstructionSettings, setObstructionSettings] = useState<ObstructionSettings>({
    hasHighBuilding: false,
    hasFence: false,
    floorLevel: 1,
    buildingHeight: "low",
  });
  const [results, setResults] = useState<Vegetable[]>([]);
  const [adjustedSunlight, setAdjustedSunlight] = useState<number>(0);

  // 環境条件による日当たり調整を計算
  const calculateAdjustedSunlight = (baseSunlight: number): number => {
    let adjusted = baseSunlight;

    // 高い建物がある場合
    if (obstructionSettings.hasHighBuilding) {
      adjusted -= 1.5;
    }

    // 柵がある場合
    if (obstructionSettings.hasFence) {
      adjusted -= 0.5;
    }

    // 階数による調整（1階は-1時間、2階以上は+0.5時間/階）
    if (obstructionSettings.floorLevel === 1) {
      adjusted -= 1;
    } else if (obstructionSettings.floorLevel > 1) {
      adjusted += (obstructionSettings.floorLevel - 1) * 0.5;
    }

    // 周囲の建物の高さによる調整
    if (obstructionSettings.buildingHeight === "high") {
      adjusted -= 1;
    } else if (obstructionSettings.buildingHeight === "medium") {
      adjusted -= 0.5;
    }

    return Math.max(0, Math.round(adjusted * 10) / 10);
  };

  const handleDiagnosis = () => {
    if (!direction) {
      alert("方角を選択してください");
      return;
    }

    let sunlight: number;
    if (useCustom) {
      sunlight = customSunlight;
    } else {
      const range = directionSunlight[direction];
      sunlight = (range.min + range.max) / 2;
      sunlight = calculateAdjustedSunlight(sunlight);
    }

    setAdjustedSunlight(sunlight);

    // 季節と日当たりでフィルタリング
    const filtered = vegetables.filter((veg) => {
      const seasonMatch = veg.seasons.includes(season);
      const sunlightMatch = sunlight >= veg.minSunlight && sunlight <= veg.maxSunlight;
      return seasonMatch && sunlightMatch;
    });

    setResults(filtered);
  };

  const getCareLevelText = (level: string) => {
    if (level === "easy") return "初心者向け";
    if (level === "moderate") return "中級者向け";
    return "上級者向け";
  };

  const getCareLevelColor = (level: string) => {
    if (level === "easy") return "bg-emerald-500 text-white";
    if (level === "moderate") return "bg-amber-500 text-white";
    return "bg-orange-500 text-white";
  };

  // 室内栽培可能な野菜を取得
  const indoorVegetables = vegetables.filter((veg) => veg.canGrowIndoor);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-emerald-400 hover:text-emerald-300 mb-4 transition"
          >
            ← ホームに戻る
          </Link>
          <div className="mb-3">
            <Link
              href="/"
              className="text-sm text-gray-600 hover:text-gray-800 mb-2 inline-block"
            >
              GreenFit
            </Link>
            <span className="text-gray-400 mx-2">/</span>
            <span className="text-green-600 font-semibold">Farmit</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400">
            Farmit
          </h1>
          <p className="text-gray-600 text-lg">
            あなたのベランダに最適な野菜を見つけよう
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* 左側：入力フォーム */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-800">
                <MapPin className="w-6 h-6 mr-2 text-green-500" />
                ベランダの情報を教えてください
              </h2>

              <form onSubmit={(e) => { e.preventDefault(); handleDiagnosis(); }} className="space-y-6">
                {/* 季節選択 */}
                <div>
                  <label className="block text-lg font-semibold mb-3">
                    1. 栽培を始める季節
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(Object.keys(seasonLabels) as Season[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSeason(s)}
                        className={`px-4 py-3 rounded-lg font-medium transition-all ${
                          season === s
                            ? "bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-lg scale-105"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                        }`}
                      >
                        {seasonLabels[s]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 方角選択 */}
                <div>
                  <label className="block text-lg font-semibold mb-3">
                    2. ベランダの方角
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {(Object.keys(directionLabels) as Direction[]).map((dir) => (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => setDirection(dir)}
                        className={`px-3 py-2 rounded-lg font-medium text-sm transition-all ${
                          direction === dir
                            ? "bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-lg scale-105"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                        }`}
                      >
                        {directionLabels[dir]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 日当たり時間の直接入力 */}
                <div>
                  <label className="flex items-center mb-3">
                    <input
                      type="checkbox"
                      checked={useCustom}
                      onChange={(e) => setUseCustom(e.target.checked)}
                      className="mr-2 w-5 h-5"
                    />
                    <span className="text-lg font-semibold">日当たり時間を直接入力する</span>
                  </label>
                  {useCustom && (
                    <div className="mt-3">
                      <input
                        type="number"
                        min="0"
                        max="12"
                        step="0.5"
                        value={customSunlight}
                        onChange={(e) => setCustomSunlight(parseFloat(e.target.value) || 0)}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="日当たり時間（例: 6.5）"
                      />
                      <p className="text-sm text-gray-400 mt-2">
                        実測値または推定値を入力してください
                      </p>
                    </div>
                  )}
                </div>

                {/* 環境条件の調整（アコーディオン） */}
                {!useCustom && (
                  <div className="border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setIsObstructionOpen(!isObstructionOpen)}
                      className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 flex items-center justify-between text-left transition"
                    >
                      <span className="text-lg font-semibold flex items-center">
                        <Sparkles className="w-5 h-5 mr-2 text-green-400" />
                        もっと詳しく診断する（オプション）
                      </span>
                      <span className="text-2xl">{isObstructionOpen ? "−" : "+"}</span>
                    </button>
                    {isObstructionOpen && (
                      <div className="p-4 space-y-4 bg-gray-850">
                        <div>
                          <label className="flex items-center mb-2">
                            <input
                              type="checkbox"
                              checked={obstructionSettings.hasHighBuilding}
                              onChange={(e) =>
                                setObstructionSettings({
                                  ...obstructionSettings,
                                  hasHighBuilding: e.target.checked,
                                })
                              }
                              className="mr-2"
                            />
                            <span>前に高い建物がある</span>
                          </label>
                        </div>
                        <div>
                          <label className="flex items-center mb-2">
                            <input
                              type="checkbox"
                              checked={obstructionSettings.hasFence}
                              onChange={(e) =>
                                setObstructionSettings({
                                  ...obstructionSettings,
                                  hasFence: e.target.checked,
                                })
                              }
                              className="mr-2"
                            />
                            <span>柵で日光が入りづらい</span>
                          </label>
                        </div>
                        <div>
                          <label className="block mb-2">ベランダの階数</label>
                          <input
                            type="number"
                            min="1"
                            max="50"
                            value={obstructionSettings.floorLevel}
                            onChange={(e) =>
                              setObstructionSettings({
                                ...obstructionSettings,
                                floorLevel: parseInt(e.target.value) || 1,
                              })
                            }
                            className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <label className="block mb-2">周囲の建物の高さ</label>
                          <div className="grid grid-cols-3 gap-2">
                            {(["low", "medium", "high"] as const).map((height) => (
                              <button
                                key={height}
                                type="button"
                                onClick={() =>
                                  setObstructionSettings({
                                    ...obstructionSettings,
                                    buildingHeight: height,
                                  })
                                }
                                className={`px-3 py-2 rounded-lg text-sm transition-all ${
                                  obstructionSettings.buildingHeight === height
                                    ? "bg-green-600 text-white"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                                }`}
                              >
                                {height === "low" ? "低い" : height === "medium" ? "中程度" : "高い"}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-bold py-4 px-6 rounded-xl transition duration-200 ease-in-out transform hover:scale-105 shadow-lg text-lg flex items-center justify-center"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  育てられる野菜を見る
                </button>
              </form>
            </div>
          </div>

          {/* 右側：結果表示 */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Sparkles className="w-6 h-6 mr-2 text-green-400" />
                診断結果
              </h2>

              {results.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                  <Sprout className="w-16 h-16 mb-4 text-gray-500" />
                  <p className="text-center text-lg">
                    左側のフォームを入力して<br />
                    診断ボタンをクリックしてください
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* 日当たり時間表示 */}
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-300">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">推定日当たり時間</h3>
                      <div className="text-3xl font-bold text-green-600">
                        {adjustedSunlight}
                        <span className="text-lg font-normal text-gray-600">時間</span>
                      </div>
                    </div>
                  </div>

                  {/* おすすめの野菜 */}
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center text-gray-800">
                      <Leaf className="w-6 h-6 mr-2 text-green-500" />
                      育てられる野菜（{results.length}種類）
                    </h3>
                    <div className="space-y-4">
                      {results.map((veg) => (
                        <div
                          key={veg.name}
                          className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-lg font-bold text-gray-800">{veg.name}</h4>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${getCareLevelColor(veg.careLevel)}`}>
                              {getCareLevelText(veg.careLevel)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mb-3">
                            {veg.description}
                          </p>
                          <div className="flex gap-2 mt-3">
                            <Link
                              href={`/vegetables/${generateSlug(veg.name)}`}
                              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-center font-semibold py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center"
                            >
                              <BookOpen className="w-4 h-4 mr-1" />
                              詳しい育て方
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 季節に適さない場合のメッセージ */}
                  {results.length === 0 && (season === "winter" || season === "autumn") && (
                    <div className="bg-amber-50 border border-amber-300 p-6 rounded-xl">
                      <h3 className="text-lg font-bold mb-2 text-amber-900 flex items-center">
                        <Clock className="w-5 h-5 mr-2" />
                        この季節は屋外栽培が難しいかもしれません
                      </h3>
                      <p className="text-gray-800 mb-4">
                        {season === "winter"
                          ? "冬は多くの野菜の栽培が難しい時期です。春まで待つか、室内栽培を検討してみましょう。"
                          : "秋は一部の野菜のみが栽培可能です。春や夏の方が選択肢が広がります。"}
                      </p>
                      {indoorVegetables.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-2 text-amber-800 flex items-center">
                            <Lightbulb className="w-4 h-4 mr-2" />
                            室内で育てられる野菜
                          </h4>
                          <div className="space-y-2">
                            {indoorVegetables.slice(0, 3).map((veg) => (
                              <div key={veg.name} className="bg-white p-3 rounded-lg border border-gray-200">
                                <div className="flex items-center justify-between">
                                  <span className="font-medium text-gray-800">{veg.name}</span>
                                  <Link
                                    href={`/vegetables/${generateSlug(veg.name)}`}
                                    className="text-green-600 hover:text-green-700 text-sm"
                                  >
                                    詳しく見る →
                                  </Link>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

