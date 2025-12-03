import Link from "next/link";
import { Heart, Target, Users, Sparkles } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GreenFitについて - サービス紹介",
  description: "GreenFitは、あなたの環境に最適な植物を見つけるための診断アプリです。観葉植物からベランダ菜園まで、植物のある暮らしをサポートします。",
  openGraph: {
    title: "GreenFitについて",
    description: "あなたの環境に最適な植物を見つける",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ヒーローセクション */}
      <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500">
              GreenFitについて
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              あなたの環境にぴったりの植物を見つけ、<br />
              植物のある暮らしをもっと楽しく
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* ミッション */}
        <section className="max-w-4xl mx-auto mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
              <Heart className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">私たちのミッション</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              GreenFitは、「誰もが簡単に植物のある暮らしを始められる」ことを目指しています。
              部屋の環境に合わない植物を選んでしまい、すぐに枯らしてしまった経験はありませんか？
              私たちは、そんな失敗をなくし、植物との楽しい時間を提供したいと考えています。
            </p>
          </div>
        </section>

        {/* サービスの特徴 */}
        <section className="max-w-6xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            GreenFitの特徴
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200">
              <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                簡単3ステップ診断
              </h3>
              <p className="text-gray-600 leading-relaxed">
                部屋の方角、窓のサイズ、距離を選ぶだけ。わずか1分で、あなたの環境に最適な植物が分かります。
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-green-50 rounded-2xl p-8 border border-teal-200">
              <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                科学的な診断ロジック
              </h3>
              <p className="text-gray-600 leading-relaxed">
                日照条件を数値化し、各植物の適正環境と照合。根拠のある提案で、育成の成功率を高めます。
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                初心者に優しい
              </h3>
              <p className="text-gray-600 leading-relaxed">
                育てやすさレベル、水やり頻度、詳しい育て方ガイドを完備。初めての方でも安心して始められます。
              </p>
            </div>
          </div>
        </section>

        {/* 提供サービス */}
        <section className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            提供サービス
          </h2>
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🌿</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Leafit - 観葉植物診断</h3>
                  <p className="text-gray-600 leading-relaxed">
                    部屋の環境を診断し、50種類以上の観葉植物データベースから最適な植物を提案。
                    各植物の詳しい育て方、花言葉、購入リンクも提供します。
                  </p>
                  <Link href="/plants/diagnosis" className="inline-block mt-3 text-emerald-600 font-semibold hover:underline">
                    診断を試す →
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🥬</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Farmit - ベランダ菜園診断</h3>
                  <p className="text-gray-600 leading-relaxed">
                    ベランダの日当たりと季節から、育てられる野菜を診断。
                    栽培カレンダー、収穫量予測、コストシミュレーターも完備。
                  </p>
                  <Link href="/vegetables" className="inline-block mt-3 text-green-600 font-semibold hover:underline">
                    診断を試す →
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📚</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">育て方ガイド・ブログ</h3>
                  <p className="text-gray-600 leading-relaxed">
                    初心者から上級者まで役立つ育て方ガイド、最新トレンド、インテリア事例などを定期的に配信。
                    植物のある暮らしをより豊かにする情報をお届けします。
                  </p>
                  <div className="flex gap-4 mt-3">
                    <Link href="/guides" className="text-teal-600 font-semibold hover:underline">
                      ガイドを見る →
                    </Link>
                    <Link href="/blog" className="text-teal-600 font-semibold hover:underline">
                      ブログを見る →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              今すぐ始めよう
            </h2>
            <p className="text-emerald-50 text-lg mb-8">
              たった1分の診断で、あなたにぴったりの植物が見つかります
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/plants/diagnosis"
                className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold hover:bg-emerald-50 transition"
              >
                観葉植物診断
              </Link>
              <Link
                href="/vegetables"
                className="bg-white/20 backdrop-blur text-white border-2 border-white px-8 py-4 rounded-xl font-bold hover:bg-white/30 transition"
              >
                ベランダ菜園診断
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

