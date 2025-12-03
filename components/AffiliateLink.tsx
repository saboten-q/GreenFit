"use client";

interface AffiliateLinkProps {
  type: "amazon" | "rakuten";
  asin?: string;
  keyword?: string;
  text: string;
}

export function AffiliateLink({ type, asin, keyword, text }: AffiliateLinkProps) {
  // 実際のアフィリエイトIDは環境変数から取得
  const amazonTag = process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG || "YOUR_AMAZON_TAG";
  const rakutenId = process.env.NEXT_PUBLIC_RAKUTEN_AFFILIATE_ID || "YOUR_RAKUTEN_ID";

  const getUrl = () => {
    if (type === "amazon" && asin) {
      return `https://www.amazon.co.jp/dp/${asin}?tag=${amazonTag}`;
    }
    if (type === "rakuten" && keyword) {
      return `https://hb.afl.rakuten.co.jp/hgc/${rakutenId}/?pc=https%3A%2F%2Fsearch.rakuten.co.jp%2Fsearch%2Fmall%2F${encodeURIComponent(keyword)}%2F`;
    }
    return "#";
  };

  return (
    <a
      href={getUrl()}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="block w-full bg-orange-500 hover:bg-orange-600 text-white text-center py-2 px-4 rounded-lg transition-colors text-sm font-semibold"
    >
      {text}
    </a>
  );
}



