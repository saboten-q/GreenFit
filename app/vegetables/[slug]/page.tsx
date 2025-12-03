import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  getVegetableBySlug, 
  getAllVegetableSlugs,
  generateSlug,
} from "@/lib/vegetable-database";
import { getVegetableContent } from "@/lib/vegetable-content";
import { vegetables } from "@/lib/vegetable-database";
import type { Metadata } from "next";
import { AffiliateLink } from "@/components/AffiliateLink";
import { BarChart3, Sun, Thermometer, DollarSign, Sparkles, Flower2, Droplet, MapPin, Sprout, AlertTriangle, ShoppingBag, Home as HomeIcon } from "lucide-react";

// 静的生成のためのパス生成
export async function generateStaticParams() {
  const slugs = getAllVegetableSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

// メタデータ生成
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const vegetable = getVegetableBySlug(slug);
  const content = getVegetableContent(slug);
  
  if (!vegetable) {
    return {
      title: "野菜が見つかりません | ベランダ菜園アプリ",
    };
  }

  return {
    title: `${vegetable.name}の育て方 | ベランダ菜園アプリ`,
    description: content.metaDescription,
    keywords: content.keywords.join(", "),
    openGraph: {
      title: `${vegetable.name}の育て方 | ベランダ菜園アプリ`,
      description: content.metaDescription,
      type: "article",
    },
  };
}

export default async function VegetableDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const vegetable = getVegetableBySlug(slug);
  const content = getVegetableContent(slug);
  
  if (!vegetable) {
    notFound();
  }

  // 育成難易度の表示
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

  // 日当たりレベルの表示
  const getSunlightText = (min: number, max: number) => {
    if (min >= 6) return "日当たりが大好き";
    if (min >= 4) return "明るい場所が好き";
    if (min >= 3) return "半日陰でもOK";
    return "日当たりが少なくても育つ";
  };
  
  const getSunlightIcons = (min: number) => {
    if (min >= 6) return 3;
    if (min >= 4) return 2;
    if (min >= 3) return 1;
    return 0;
  };

  // 季節の表示
  const seasonLabels: Record<string, string> = {
    spring: "春",
    summer: "夏",
    autumn: "秋",
    winter: "冬",
  };

  // 関連野菜（同じ難易度の野菜を3つ）
  const relatedVegetables = vegetables
    .filter(v => v.careLevel === vegetable.careLevel && v.name !== vegetable.name)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-gray-800 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* パンくずリスト */}
        <nav className="mb-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-gray-800 transition">
            GreenFit
          </Link>
          <span className="mx-2">/</span>
          <Link href="/vegetables" className="hover:text-green-600 transition text-green-600">
            Farmit
          </Link>
          <span className="mx-2">/</span>
          <Link href="/vegetables/list" className="hover:text-green-600 transition">
            野菜図鑑
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800 font-medium">{vegetable.name}</span>
        </nav>

        {/* 1. ヒーローセクション */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8 border border-gray-200">
          <div className="p-8">
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-4xl font-bold text-gray-800">
                {vegetable.name}
              </h1>
              <span
                className={`px-3 py-1.5 rounded-lg text-sm font-bold whitespace-nowrap ml-4 ${getCareLevelColor(vegetable.careLevel)}`}
              >
                {getCareLevelText(vegetable.careLevel)}
              </span>
            </div>
            
            <p className="text-xl text-green-600 font-medium mb-4">
              {content.catchphrase}
            </p>
            
            <p className="text-gray-400 leading-relaxed">
              {vegetable.description}
            </p>
          </div>
        </div>

        {/* 2. クイック情報カード */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
            <BarChart3 className="w-6 h-6 mr-2 text-green-600" />
            基本情報
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
              <div className="mb-2 flex items-center">
                {Array(getSunlightIcons(vegetable.minSunlight)).fill(null).map((_, i) => (
                  <Sun key={i} className="w-6 h-6 text-yellow-500" />
                ))}
              </div>
              <div className="text-xs text-gray-600 mb-1">日当たり</div>
              <div className="font-bold text-gray-800 text-sm">{getSunlightText(vegetable.minSunlight, vegetable.maxSunlight)}</div>
              <div className="text-xs text-gray-500 mt-1">{vegetable.minSunlight}〜{vegetable.maxSunlight}時間</div>
            </div>
            
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-200">
              <div className="text-3xl mb-2">📅</div>
              <div className="text-xs text-gray-600 mb-1">育てられる季節</div>
              <div className="font-bold text-gray-800 text-sm">
                {vegetable.seasons.map(s => seasonLabels[s]).join("・")}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-lg border border-emerald-200">
              <div className="text-3xl mb-2">🌾</div>
              <div className="text-xs text-gray-600 mb-1">収穫時期</div>
              <div className="font-bold text-gray-800">{content.harvestTime}</div>
            </div>
            
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-4 rounded-lg border border-rose-200">
              <Thermometer className="w-8 h-8 mb-2 text-rose-500" />
              <div className="text-xs text-gray-600 mb-1">適温</div>
              <div className="font-bold text-gray-800">{content.temperature}</div>
            </div>
          </div>
          
          <div className="mt-4 bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-200">
            <div className="text-xs text-gray-600 mb-1 flex items-center">
              <DollarSign className="w-4 h-4 mr-1" />
              価格帯
            </div>
            <div className="font-bold text-lg text-gray-800">{content.priceRange}</div>
          </div>
        </div>

        {/* 3. こんな人におすすめ */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg p-6 mb-8 border-2 border-green-300">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
            <Sparkles className="w-6 h-6 mr-2" />
            こんな人におすすめ
          </h2>
          <div className="space-y-2">
            {content.recommendedFor.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 p-3 rounded-lg text-gray-700 font-medium shadow-sm border border-gray-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* 4. 育て方ガイド */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-2 border-green-200">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
            <Flower2 className="w-6 h-6 mr-2 text-green-600" />
            育て方ガイド
          </h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-lg font-bold text-green-600 mb-2">
                基本の育て方
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {content.careGuide.basic}
              </p>
            </div>
            
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-lg font-bold text-blue-700 mb-2 flex items-center">
                <Droplet className="w-5 h-5 mr-2" />
                水やり
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {content.careGuide.watering}
              </p>
            </div>
            
            <div className="border-l-4 border-amber-500 pl-4">
              <h3 className="text-lg font-bold text-amber-700 mb-2 flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                置き場所
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {content.careGuide.placement}
              </p>
            </div>
            
            <div className="border-l-4 border-teal-500 pl-4">
              <h3 className="text-lg font-bold text-teal-700 mb-2 flex items-center">
                <Sprout className="w-5 h-5 mr-2" />
                肥料
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {content.careGuide.fertilizing}
              </p>
            </div>
            
            <div className="bg-red-50 rounded-lg p-4 border-2 border-red-300">
              <h3 className="text-lg font-bold text-red-700 mb-3 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                よくある失敗と対策
              </h3>
              <div className="space-y-2">
                {content.careGuide.commonMistakes.map((mistake, index) => (
                  <div
                    key={index}
                    className="text-gray-700 leading-relaxed"
                  >
                    {mistake}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 5. Q&A */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-2 border-green-200">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
            <span className="mr-2">💬</span>
            よくある質問
          </h2>
          
          <div className="space-y-4">
            {content.faq.map((item, index) => (
              <details
                key={index}
                className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200 overflow-hidden group"
              >
                <summary className="cursor-pointer p-4 font-bold text-gray-800 hover:bg-green-100 transition list-none">
                  <div className="flex items-center">
                    <span className="mr-3 text-green-600 group-open:rotate-90 transition-transform">
                      ▶
                    </span>
                    <span>Q. {item.question}</span>
                  </div>
                </summary>
                <div className="p-4 pt-0 text-gray-700 leading-relaxed">
                  <span className="font-bold text-green-600">A. </span>
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* 6. 購入セクション */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-2 border-green-200">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
            <ShoppingBag className="w-6 h-6 mr-2 text-green-600" />
            購入リンク
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {vegetable.amazonAsin && (
              <AffiliateLink
                type="amazon"
                asin={vegetable.amazonAsin}
                text={`${vegetable.name}をAmazonで見る`}
              />
            )}
            {vegetable.rakutenKeyword && (
              <AffiliateLink
                type="rakuten"
                keyword={vegetable.rakutenKeyword}
                text={`${vegetable.name}を楽天で見る`}
              />
            )}
          </div>
        </div>

        {/* 7. 関連する野菜 */}
        {relatedVegetables.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
              <Sprout className="w-6 h-6 mr-2 text-green-600" />
              この野菜も育てやすい（同じ難易度）
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedVegetables.map((relatedVeg) => {
                const relatedSlug = generateSlug(relatedVeg.name);
                return (
                  <Link
                    key={relatedVeg.name}
                    href={`/vegetables/${relatedSlug}`}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-green-200 hover:border-green-400 hover:scale-105"
                  >
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 mb-2">
                        {relatedVeg.name}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                        {relatedVeg.description}
                      </p>
                      <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getCareLevelColor(relatedVeg.careLevel)}`}>
                        {getCareLevelText(relatedVeg.careLevel)}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* 8. 診断に戻るCTA */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-xl p-8 mb-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4 flex items-center justify-center">
            <HomeIcon className="w-6 h-6 mr-2" />
            あなたのベランダで育てられる野菜を見てみましょう
          </h2>
          <p className="mb-6 text-green-50">
            ベランダの環境と季節に合わせて、育てられる野菜をご提案します
          </p>
          <Link
            href="/diagnosis"
            className="inline-block bg-white text-green-600 font-bold py-4 px-10 rounded-xl hover:bg-green-50 transition duration-200 shadow-lg"
          >
            育てられる野菜を確認する →
          </Link>
        </div>
      </div>
    </div>
  );
}

