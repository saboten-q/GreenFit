"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";

interface RakutenProduct {
  itemName: string;
  itemPrice: number;
  itemUrl: string;
  affiliateUrl: string;
  imageUrl: string;
  shopName: string;
  reviewAverage?: number;
  reviewCount?: number;
}

interface RakutenInlineProductsProps {
  plantName: string;
  searchKeyword?: string;
  affiliateUrl?: string;
}

/**
 * 診断結果カード内など、狭いスペースで使うコンパクトな楽天商品表示コンポーネント
 */
export function RakutenInlineProducts({
  plantName,
  searchKeyword,
  affiliateUrl,
}: RakutenInlineProductsProps) {
  const [products, setProducts] = useState<RakutenProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const keyword = searchKeyword || `観葉植物 ${plantName}`;
        const response = await fetch(
          `/api/rakuten-products?keyword=${encodeURIComponent(keyword)}`
        );

        if (!response.ok) {
          console.error("RakutenInlineProducts: fetch error", response.status);
          setProducts([]);
          return;
        }

        const data = await response.json();
        // 多すぎると圧迫するので3件までに絞る
        setProducts((data.products || []).slice(0, 3));
      } catch (error) {
        console.error("RakutenInlineProducts: fetch error", error);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [plantName, searchKeyword]);

  if (isLoading) {
    return (
      <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700 flex items-center gap-2">
        <span className="inline-block h-3 w-3 animate-spin rounded-full border-b-2 border-amber-500" />
        楽天の商品を読み込み中…
      </div>
    );
  }

  if (products.length === 0) {
    // 商品が0件でも「楽天枠」が常に見えるように、最低限の案内を表示
    if (!affiliateUrl) {
      const keywordText = searchKeyword || `観葉植物 ${plantName}`;
      return (
        <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[11px] text-gray-600">
          現在この条件に合う商品は見つかりませんでした。楽天市場で「{keywordText}
          」と検索してみてください。
        </div>
      );
    }

    return (
      <div className="mt-3">
        <a
          href={affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 px-3 py-2 text-xs font-semibold text-white transition hover:from-rose-600 hover:to-pink-600"
        >
          <ShoppingBag className="mr-1 h-3 w-3" />
          楽天で商品を見る
        </a>
      </div>
    );
  }

  return (
    <div className="mt-3 space-y-2">
      <div className="flex items-center gap-1 text-xs font-semibold text-amber-800">
        <ShoppingBag className="h-3 w-3" />
        <span>楽天で買えるおすすめ商品</span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {products.map((product, index) => (
          <a
            key={index}
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-32 flex-shrink-0 flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition"
          >
            {product.imageUrl && (
              <div className="relative w-full pb-[100%] bg-gray-100">
                <img
                  src={product.imageUrl}
                  alt={product.itemName}
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(e) => {
                    // leafit の実装と同じく、エラー時は透明なプレースホルダ画像に差し替え
                    e.currentTarget.src =
                      "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>";
                  }}
                />
              </div>
            )}
            <div className="p-2">
              <p className="line-clamp-2 text-[10px] font-medium text-gray-800">
                {product.itemName}
              </p>
              <p className="mt-1 text-xs font-bold text-amber-600">
                ¥{product.itemPrice.toLocaleString()}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}


