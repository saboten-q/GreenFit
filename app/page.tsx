import Link from "next/link";
import { Home as HomeIcon, Leaf, Sparkles, Sun, BarChart3, BookOpen, Calendar } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* ヒーローセクション */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50">
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500">
              GreenFit
            </h1>
            <p className="text-2xl md:text-3xl font-bold mb-4 text-gray-700">
              あなたの環境にぴったりの植物を見つけよう
            </p>
            <p className="text-lg text-gray-600 mb-12">
              部屋の観葉植物からベランダの野菜まで、日当たり診断で最適な提案を
            </p>
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="container mx-auto px-4 py-16">
        {/* 観葉植物セクション */}
        <section className="mb-20">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800">Leafit</h2>
              <span className="px-3 py-1 bg-emerald-100 border border-emerald-300 rounded-lg text-sm text-emerald-700">
                観葉植物
              </span>
            </div>
            <p className="text-gray-600 text-lg mb-6">あなたの部屋にぴったりの観葉植物を探す</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
              <HomeIcon className="w-12 h-12 mb-4 text-emerald-500" />
              <h3 className="text-xl font-bold mb-2 text-gray-800">部屋の環境診断</h3>
              <p className="text-gray-600 text-sm mb-4">
                方角、窓のサイズ、距離から最適な観葉植物を提案
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
              <Leaf className="w-12 h-12 mb-4 text-emerald-500" />
              <h3 className="text-xl font-bold mb-2 text-gray-800">50種類の植物図鑑</h3>
              <p className="text-gray-600 text-sm mb-4">
                初心者向けから上級者向けまで、詳しい育て方を解説
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200 shadow-sm hover:shadow-md transition-shadow">
              <Sparkles className="w-12 h-12 mb-4 text-emerald-500" />
              <h3 className="text-xl font-bold mb-2 text-gray-800">難易度別提案</h3>
              <p className="text-gray-600 text-sm mb-4">
                あなたのレベルに合わせた植物を自動で選別
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <Link
              href="/plants/diagnosis"
              className="inline-block px-10 py-5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              診断を始める →
            </Link>
          </div>
        </section>

        {/* 野菜セクション */}
        <section className="mb-20">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800">Farmit</h2>
              <span className="px-3 py-1 bg-green-100 border border-green-300 rounded-lg text-sm text-green-700">
                ベランダ菜園
              </span>
            </div>
            <p className="text-gray-600 text-lg mb-6">あなたのベランダに最適な野菜を探す</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200 shadow-sm hover:shadow-md transition-shadow">
              <Sun className="w-12 h-12 mb-4 text-green-500" />
              <h3 className="text-xl font-bold mb-2 text-gray-800">季節×日当たり診断</h3>
              <p className="text-gray-600 text-sm mb-4">
                季節とベランダ環境から育てられる野菜を提案
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200 shadow-sm hover:shadow-md transition-shadow">
              <Calendar className="w-12 h-12 mb-4 text-green-500" />
              <h3 className="text-xl font-bold mb-2 text-gray-800">季節別栽培ガイド</h3>
              <p className="text-gray-600 text-sm mb-4">
                春夏秋冬それぞれの季節に適した野菜を紹介
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200 shadow-sm hover:shadow-md transition-shadow">
              <BookOpen className="w-12 h-12 mb-4 text-green-500" />
              <h3 className="text-xl font-bold mb-2 text-gray-800">詳細な育て方</h3>
              <p className="text-gray-600 text-sm mb-4">
                各野菜の育て方、Q&A、よくある失敗を解説
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <Link
              href="/vegetables"
              className="inline-block px-10 py-5 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-lg text-lg"
            >
              診断を始める →
            </Link>
          </div>
        </section>

        {/* 便利なリンク */}
        <section className="border-t border-gray-200 pt-16">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">便利なリンク</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link
              href="/plants"
              className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-6 hover:from-emerald-600 hover:to-teal-600 transition-all transform hover:scale-105 text-white shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-2">観葉植物図鑑</h3>
              <p className="text-emerald-50">全50種類の観葉植物を見る</p>
            </Link>
            <Link
              href="/vegetables/list"
              className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-6 hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105 text-white shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-2">野菜図鑑</h3>
              <p className="text-green-50">育てられる野菜を一覧で見る</p>
            </Link>
          </div>
        </section>
      </div>

      {/* フッター */}
      <footer className="border-t border-gray-200 mt-20 py-12 bg-gray-50">
        <div className="container mx-auto px-4 text-center text-gray-600 text-sm">
          <p>GreenFit - あなたの環境にぴったりの植物を見つけよう</p>
        </div>
      </footer>
    </div>
  );
}
