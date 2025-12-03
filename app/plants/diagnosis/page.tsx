"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import type {
  DiagnosisInput,
  DiagnosisResult,
  Direction,
  WindowSize,
  DistanceFromWindow,
} from "@/types/plant-diagnosis";
import {
  DirectionLabels,
  WindowSizeLabels,
  DistanceLabels,
  SunlightLevelLabels,
  SunlightLevelDescriptions,
  SunlightLevelColors,
} from "@/types/plant-diagnosis";
import { diagnose, encodeResultToUrl, decodeUrlToInput } from "@/lib/diagnosis-engine";
import { generateSlug } from "@/lib/plant-content";
import { plantDatabase } from "@/lib/plant-database";
import { MapPin, Sparkles, Sprout, Lightbulb, Flower2, Droplet, BookOpen, ShoppingBag } from "lucide-react";
import { RakutenInlineProducts } from "@/components/RakutenInlineProducts";

export default function PlantsDiagnosisPage() {
  const searchParams = useSearchParams();
  
  const [formData, setFormData] = useState<DiagnosisInput>({
    direction: "south",
    windowSize: "medium",
    distanceFromWindow: "near",
    hasObstruction: false,
    hasCurtain: false,
    hasGrowLight: false,
    roomBrightness: "medium",
  });

  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [shareUrl, setShareUrl] = useState<string>("");
  const [showCopyNotification, setShowCopyNotification] = useState(false);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  // URLパラメータから診断入力を読み込む
  useEffect(() => {
    const input = decodeUrlToInput(searchParams);
    if (input) {
      setFormData(input);
      const diagnosisResult = diagnose(input);
      setResult(diagnosisResult);
    }
  }, [searchParams]);

  const handleDirectionChange = (direction: Direction) => {
    setFormData((prev) => ({ ...prev, direction }));
  };

  const handleWindowSizeChange = (windowSize: WindowSize) => {
    setFormData((prev) => ({ ...prev, windowSize }));
  };

  const handleDistanceChange = (distanceFromWindow: DistanceFromWindow) => {
    setFormData((prev) => ({ ...prev, distanceFromWindow }));
  };

  const handleObstructionChange = (hasObstruction: boolean) => {
    setFormData((prev) => ({ ...prev, hasObstruction }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const diagnosisResult = diagnose(formData);
    setResult(diagnosisResult);
    setShareUrl("");
  };

  useEffect(() => {
    if (result) {
      const url = encodeResultToUrl(result.input);
      setShareUrl(url);
    }
  }, [result]);

  const handleCopyUrl = async () => {
    if (shareUrl) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setShowCopyNotification(true);
        setTimeout(() => setShowCopyNotification(false), 2000);
      } catch (err) {
        alert("URLのコピーに失敗しました");
      }
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-4 transition"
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
            <span className="text-emerald-600 font-semibold">Leafit</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400">
            Leafit
          </h1>
          <p className="text-gray-600 text-lg">
            あなたの部屋にぴったりの観葉植物を見つけよう
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* 左側：入力フォーム */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-800">
                <MapPin className="w-6 h-6 mr-2 text-emerald-500" />
                お部屋の情報を教えてください
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 部屋の方角 */}
                <div>
                  <label className="block text-lg font-semibold mb-3">
                    1. 部屋の方角
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(Object.keys(DirectionLabels) as Direction[]).map((dir) => (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => handleDirectionChange(dir)}
                        className={`px-4 py-3 rounded-lg font-medium transition-all ${
                          formData.direction === dir
                            ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg scale-105"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                        }`}
                      >
                        {DirectionLabels[dir]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 窓のサイズ */}
                <div>
                  <label className="block text-lg font-semibold mb-3">
                    2. 窓のサイズ
                  </label>
                  <div className="space-y-2">
                    {(Object.keys(WindowSizeLabels) as WindowSize[]).map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => handleWindowSizeChange(size)}
                        className={`w-full px-4 py-3 rounded-lg font-medium text-left transition-all ${
                          formData.windowSize === size
                            ? "bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-lg"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                        }`}
                      >
                        {WindowSizeLabels[size]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 窓からの距離 */}
                <div>
                  <label className="block text-lg font-semibold mb-3">
                    3. 植物を置く場所（窓からの距離）
                  </label>
                  <div className="space-y-2">
                    {(Object.keys(DistanceLabels) as DistanceFromWindow[]).map((dist) => (
                      <button
                        key={dist}
                        type="button"
                        onClick={() => handleDistanceChange(dist)}
                        className={`w-full px-4 py-3 rounded-lg font-medium text-left transition-all ${
                          formData.distanceFromWindow === dist
                            ? "bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-lg"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                        }`}
                      >
                        {DistanceLabels[dist]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 建物の有無 */}
                <div>
                  <label className="block text-lg font-semibold mb-3">
                    4. 向かいの建物
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleObstructionChange(false)}
                      className={`px-4 py-3 rounded-lg font-medium transition-all ${
                        !formData.hasObstruction
                          ? "bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-lg scale-105"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                      }`}
                    >
                      なし / 低い建物
                    </button>
                    <button
                      type="button"
                      onClick={() => handleObstructionChange(true)}
                      className={`px-4 py-3 rounded-lg font-medium transition-all ${
                        formData.hasObstruction
                          ? "bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-lg scale-105"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                      }`}
                    >
                      同じ高さ以上
                    </button>
                  </div>
                </div>

                {/* 詳細設定（アコーディオン） */}
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                    className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 flex items-center justify-between text-left transition"
                  >
                    <span className="text-lg font-semibold flex items-center text-gray-800">
                      <Sparkles className="w-5 h-5 mr-2 text-emerald-500" />
                      もっと詳しく診断する（オプション）
                    </span>
                    <span className="text-2xl text-gray-600">{isAdvancedOpen ? "−" : "+"}</span>
                  </button>
                  {isAdvancedOpen && (
                    <div className="p-4 space-y-4 bg-gray-50">
                      <div>
                        <label className="flex items-center mb-2">
                          <input
                            type="checkbox"
                            checked={formData.hasCurtain || false}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                hasCurtain: e.target.checked,
                              })
                            }
                            className="mr-2"
                          />
                          <span className="text-gray-800">カーテンがある（光の透過率が下がる）</span>
                        </label>
                      </div>
                      <div>
                        <label className="flex items-center mb-2">
                          <input
                            type="checkbox"
                            checked={formData.hasGrowLight || false}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                hasGrowLight: e.target.checked,
                              })
                            }
                            className="mr-2"
                          />
                          <span className="text-gray-800">LED育成ライトを使用している</span>
                        </label>
                      </div>
                      <div>
                        <label className="block mb-2 text-gray-800">部屋全体の明るさ</label>
                        <div className="grid grid-cols-3 gap-2">
                          {(["bright", "medium", "dark"] as const).map((brightness) => (
                            <button
                              key={brightness}
                              type="button"
                              onClick={() =>
                                setFormData({
                                  ...formData,
                                  roomBrightness: brightness,
                                })
                              }
                              className={`px-3 py-2 rounded-lg text-sm transition-all ${
                                formData.roomBrightness === brightness
                                  ? "bg-emerald-600 text-white"
                                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                              }`}
                            >
                              {brightness === "bright" ? "明るい" : brightness === "medium" ? "普通" : "暗い"}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:from-emerald-700 hover:via-teal-700 hover:to-green-700 text-white font-bold py-4 px-6 rounded-xl transition duration-200 ease-in-out transform hover:scale-105 shadow-lg text-lg flex items-center justify-center"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  診断する
                </button>
              </form>
            </div>
          </div>

          {/* 右側：結果表示 */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-800">
                <Sparkles className="w-6 h-6 mr-2 text-emerald-500" />
                診断結果
              </h2>

              {!result ? (
                <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                  <Sprout className="w-16 h-16 mb-4 text-gray-500" />
                  <p className="text-center text-lg">
                    左側のフォームを入力して<br />
                    診断ボタンをクリックしてください
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* 日照レベル */}
                  <div
                    className={`p-6 rounded-xl border-2 ${
                      SunlightLevelColors[result.sunlightLevel].bg
                    } ${SunlightLevelColors[result.sunlightLevel].border}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">
                        日照レベル
                      </h3>
                      <div className="text-3xl font-bold text-gray-800">
                        {result.sunlightScore}
                        <span className="text-lg font-normal text-gray-600">
                          /100
                        </span>
                      </div>
                    </div>
                    <div
                      className={`text-3xl font-bold mb-2 ${
                        SunlightLevelColors[result.sunlightLevel].text
                      }`}
                    >
                      {SunlightLevelLabels[result.sunlightLevel]}
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      {SunlightLevelDescriptions[result.sunlightLevel]}
                    </p>
                  </div>

                  {/* アドバイス */}
                  <div className={`p-5 rounded-lg border-2 ${
                    SunlightLevelColors[result.sunlightLevel].bg
                  } ${SunlightLevelColors[result.sunlightLevel].border}`}>
                    <h3 className={`text-lg font-bold mb-3 flex items-center ${
                      SunlightLevelColors[result.sunlightLevel].text
                    }`}>
                      <Lightbulb className="w-5 h-5 mr-2" />
                      アドバイス
                    </h3>
                    <div className="text-sm text-gray-800 whitespace-pre-line leading-relaxed">
                      {result.advice}
                    </div>
                  </div>

                  {/* おすすめの植物 */}
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center text-gray-800">
                      <Flower2 className="w-6 h-6 mr-2 text-emerald-500" />
                      おすすめの観葉植物
                    </h3>
                    <div className="space-y-4">
                      {result.recommendedPlants.map((plant, index) => (
                        <div
                          key={index}
                          className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-lg font-bold text-gray-800">
                              {plant.name}
                            </h4>
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                plant.careLevel === "easy"
                                  ? "bg-emerald-600 text-white"
                                  : plant.careLevel === "moderate"
                                  ? "bg-amber-600 text-white"
                                  : "bg-orange-600 text-white"
                              }`}
                            >
                              {plant.careLevel === "easy"
                                ? "初心者向け"
                                : plant.careLevel === "moderate"
                                ? "中級者向け"
                                : "上級者向け"}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mb-1">
                            {plant.description}
                          </p>
                          <p className="text-xs text-gray-600 italic mb-2">
                            花言葉：{plant.flowerLanguage}
                          </p>
                          <p className="text-xs text-gray-600 mb-3 flex items-center">
                            <Droplet className="w-4 h-4 mr-1" />
                            水やり: {plant.wateringFrequency}
                          </p>

                          <div className="flex gap-2 mt-3">
                            <Link
                              href={`/plants/${generateSlug(plant.name)}`}
                              className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-center font-semibold py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center"
                            >
                              <BookOpen className="w-4 h-4 mr-1" />
                              詳しい育て方
                            </Link>
                          </div>
                          <RakutenInlineProducts
                            plantName={plant.name}
                            // plantDatabase には searchKeyword / affiliateUrl が入っている想定
                            // searchKeyword があればそれを優先して検索に利用
                            // 型定義には含めていないが、実データでは存在するフィールド
                            // @ts-ignore
                            searchKeyword={plant.searchKeyword}
                            affiliateUrl={plant.affiliateUrl}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

