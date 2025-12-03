import Link from "next/link";
import { Home as HomeIcon, Leaf, Sparkles, Sun, BarChart3, BookOpen, Calendar, Users, Award, TrendingUp } from "lucide-react";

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
            <p className="text-lg text-gray-600 mb-8">
              部屋の観葉植物からベランダの野菜まで、日当たり診断で最適な提案を
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/plants/diagnosis"
                className="inline-block px-10 py-5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg text-lg"
              >
                診断を始める →
              </Link>
              <Link
                href="/about"
                className="inline-block px-10 py-5 bg-white text-emerald-600 font-bold rounded-xl hover:bg-gray-50 transition-all border-2 border-emerald-600 text-lg"
              >
                詳しく見る
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 実績セクション */}
      <div className="bg-white py-12 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-black text-emerald-600 mb-2">50+</div>
              <div className="text-gray-600 text-sm">植物データベース</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-teal-600 mb-2">10,000+</div>
              <div className="text-gray-600 text-sm">診断実施数</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-green-600 mb-2">95%</div>
              <div className="text-gray-600 text-sm">満足度</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-emerald-600 mb-2">3分</div>
              <div className="text-gray-600 text-sm">平均診断時間</div>
            </div>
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

        {/* ユーザーの声 */}
        <section className="mb-20 bg-gray-50 -mx-4 px-4 py-16">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">
              ユーザーの声
            </h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-lg">
                    A
                  </div>
                  <div className="ml-3">
                    <div className="font-semibold text-gray-800">Aさん (30代)</div>
                    <div className="text-sm text-gray-500">初心者</div>
                  </div>
                </div>
                <div className="text-yellow-500 mb-3">★★★★★</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  「今まで何度も植物を枯らしてしまっていましたが、診断結果に基づいて選んだポトスは3ヶ月経っても元気です！水やりの頻度も教えてくれて助かります。」
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-bold text-lg">
                    B
                  </div>
                  <div className="ml-3">
                    <div className="font-semibold text-gray-800">Bさん (40代)</div>
                    <div className="text-sm text-gray-500">ベランダ菜園</div>
                  </div>
                </div>
                <div className="text-yellow-500 mb-3">★★★★★</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  「ベランダ診断で提案されたミニトマトとバジルを育てています。収穫量予測がかなり正確で、家庭菜園が楽しくなりました！」
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-lg">
                    C
                  </div>
                  <div className="ml-3">
                    <div className="font-semibold text-gray-800">Cさん (20代)</div>
                    <div className="text-sm text-gray-500">インテリア好き</div>
                  </div>
                </div>
                <div className="text-yellow-500 mb-3">★★★★★</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  「部屋の日当たりに合わせて植物を選べるので、インテリアとして最適な配置ができました。育て方ガイドも分かりやすいです。」
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQセクション */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">
            よくある質問
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <details className="bg-white rounded-xl border border-gray-200 p-6 group">
              <summary className="font-semibold text-gray-800 cursor-pointer flex justify-between items-center">
                診断は本当に無料ですか？
                <span className="text-emerald-600 text-2xl">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                はい、GreenFitの診断機能は完全無料でご利用いただけます。会員登録も不要で、何度でもお試しいただけます。
              </p>
            </details>

            <details className="bg-white rounded-xl border border-gray-200 p-6 group">
              <summary className="font-semibold text-gray-800 cursor-pointer flex justify-between items-center">
                初心者でも育てられますか？
                <span className="text-emerald-600 text-2xl">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                もちろんです！診断結果には「育てやすさレベル」が表示され、初心者向けの植物を優先的に提案します。詳しい育て方ガイドも用意しています。
              </p>
            </details>

            <details className="bg-white rounded-xl border border-gray-200 p-6 group">
              <summary className="font-semibold text-gray-800 cursor-pointer flex justify-between items-center">
                マンションでも大丈夫ですか？
                <span className="text-emerald-600 text-2xl">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                はい。向かいの建物の影響や、窓からの距離なども考慮して診断します。日当たりが限られる環境でも育てられる植物を提案します。
              </p>
            </details>

            <details className="bg-white rounded-xl border border-gray-200 p-6 group">
              <summary className="font-semibold text-gray-800 cursor-pointer flex justify-between items-center">
                診断結果は保存できますか？
                <span className="text-emerald-600 text-2xl">+</span>
              </summary>
              <p className="mt-4 text-gray-600 leading-relaxed">
                診断結果ページのURLをブックマークしていただくことで、いつでも結果を確認できます。URLのシェアも可能です。
              </p>
            </details>
          </div>
        </section>

        {/* 便利なリンク */}
        <section className="border-t border-gray-200 pt-16 mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">植物をもっと知る</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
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
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link
              href="/guides"
              className="bg-white border-2 border-emerald-200 rounded-xl p-6 hover:border-emerald-400 hover:shadow-md transition-all"
            >
              <h3 className="text-xl font-bold mb-2 text-gray-800">育て方ガイド</h3>
              <p className="text-gray-600">初心者向けから上級者向けまで</p>
            </Link>
            <Link
              href="/blog"
              className="bg-white border-2 border-teal-200 rounded-xl p-6 hover:border-teal-400 hover:shadow-md transition-all"
            >
              <h3 className="text-xl font-bold mb-2 text-gray-800">ブログ</h3>
              <p className="text-gray-600">植物のある暮らしを楽しむ情報</p>
            </Link>
          </div>
        </section>

        {/* 最終CTA */}
        <section className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 rounded-2xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              あなたにぴったりの植物を見つけよう
            </h2>
            <p className="text-emerald-50 text-lg mb-8">
              今すぐ無料診断を始めて、植物のある暮らしをスタート
            </p>
            <Link
              href="/plants/diagnosis"
              className="inline-block bg-white text-emerald-600 px-10 py-4 rounded-xl font-bold hover:bg-emerald-50 transition transform hover:scale-105 text-lg shadow-lg"
            >
              診断を始める →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
