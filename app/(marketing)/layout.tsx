import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: 'GreenFit - あなたにぴったりの植物が見つかる診断アプリ',
    template: '%s | GreenFit'
  },
  description: '部屋の環境に合わせた観葉植物診断。50種類以上の植物データベースから最適な提案。初心者でも安心の育て方ガイド付き。ベランダ菜園の診断も可能。',
  keywords: ['観葉植物', '診断', 'ベランダ菜園', '日当たり診断', '植物の育て方', '家庭菜園', 'インドアグリーン'],
  authors: [{ name: 'GreenFit' }],
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: 'https://greenfit.app',
    siteName: 'GreenFit',
    title: 'GreenFit - あなたにぴったりの植物が見つかる',
    description: '部屋の環境に合わせた観葉植物診断。初心者でも安心。',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GreenFit - 植物診断アプリ',
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GreenFit - あなたにぴったりの植物が見つかる',
    description: '部屋の環境に合わせた観葉植物診断。初心者でも安心。',
    images: ['/twitter-image.png'],
    creator: '@greenfit',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ヘッダー */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl md:text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500">
                GreenFit
              </span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/guides" className="text-gray-700 hover:text-emerald-600 transition font-medium">
                ガイド
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-emerald-600 transition font-medium">
                ブログ
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-emerald-600 transition font-medium">
                GreenFitとは
              </Link>
              <Link 
                href="/plants/diagnosis" 
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition font-semibold"
              >
                診断を始める
              </Link>
            </div>

            {/* モバイルメニュー */}
            <div className="md:hidden">
              <Link 
                href="/plants/diagnosis" 
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
              >
                診断
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* メインコンテンツ */}
      <main className="flex-grow">
        {children}
      </main>

      {/* フッター */}
      <footer className="bg-gray-50 border-t border-gray-200 mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* サービス */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4">診断ツール</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/plants/diagnosis" className="text-gray-600 hover:text-emerald-600 transition text-sm">
                    観葉植物診断
                  </Link>
                </li>
                <li>
                  <Link href="/vegetables" className="text-gray-600 hover:text-emerald-600 transition text-sm">
                    ベランダ菜園診断
                  </Link>
                </li>
                <li>
                  <Link href="/plants" className="text-gray-600 hover:text-emerald-600 transition text-sm">
                    植物図鑑
                  </Link>
                </li>
                <li>
                  <Link href="/vegetables/list" className="text-gray-600 hover:text-emerald-600 transition text-sm">
                    野菜図鑑
                  </Link>
                </li>
              </ul>
            </div>

            {/* コンテンツ */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4">コンテンツ</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/guides" className="text-gray-600 hover:text-emerald-600 transition text-sm">
                    育て方ガイド
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-600 hover:text-emerald-600 transition text-sm">
                    ブログ
                  </Link>
                </li>
                <li>
                  <Link href="/case-studies" className="text-gray-600 hover:text-emerald-600 transition text-sm">
                    活用事例
                  </Link>
                </li>
              </ul>
            </div>

            {/* 会社情報 */}
            <div>
              <h3 className="font-bold text-gray-800 mb-4">GreenFitについて</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-gray-600 hover:text-emerald-600 transition text-sm">
                    サービスについて
                  </Link>
                </li>
              </ul>
            </div>

            {/* ブランド -->
            <div>
              <Link href="/" className="inline-block mb-4">
                <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500">
                  GreenFit
                </span>
              </Link>
              <p className="text-gray-600 text-sm">
                あなたの環境にぴったりの植物を見つけよう
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © 2024 GreenFit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

