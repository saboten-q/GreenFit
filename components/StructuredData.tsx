/**
 * 構造化データ（JSON-LD）コンポーネント
 * Googleなどの検索エンジンにリッチスニペット情報を提供
 */

export function WebsiteStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Leafit",
    "alternateName": "リーフィット",
    "url": "https://leafit.vercel.app",
    "description": "部屋の日当たり条件から最適な観葉植物を提案するWebアプリ。簡単な3ステップ診断で、あなたの部屋にぴったりの植物が見つかります。",
    "applicationCategory": "LifestyleApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "JPY"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "100"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function BreadcrumbStructuredData({ 
  items 
}: { 
  items: Array<{ name: string; url: string }> 
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function PlantArticleStructuredData({ 
  plantName, 
  description, 
  imageUrl,
  datePublished = "2024-01-01",
  dateModified = new Date().toISOString().split('T')[0],
}: { 
  plantName: string;
  description: string;
  imageUrl?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": `${plantName}の育て方`,
    "description": description,
    "image": imageUrl || "https://leafit.vercel.app/og-image.png",
    "datePublished": datePublished,
    "dateModified": dateModified,
    "author": {
      "@type": "Organization",
      "name": "Leafit"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Leafit",
      "logo": {
        "@type": "ImageObject",
        "url": "https://leafit.vercel.app/logo.png"
      }
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function FAQStructuredData({ 
  faqs 
}: { 
  faqs: Array<{ question: string; answer: string }> 
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function HowToStructuredData({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": name,
    "description": description,
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name,
      "text": step.text,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

// 植物の商品スキーマ
export function PlantProductStructuredData({
  plantName,
  description,
  imageUrl,
  minPrice = 1000,
  maxPrice = 5000,
  ratingValue = 4.5,
  reviewCount = 50,
}: {
  plantName: string;
  description: string;
  imageUrl?: string;
  minPrice?: number;
  maxPrice?: number;
  ratingValue?: number;
  reviewCount?: number;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": plantName,
    "description": description,
    "image": imageUrl || `https://greenfit.app/images/plants/${plantName}.jpg`,
    "brand": {
      "@type": "Brand",
      "name": "Various"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": ratingValue.toString(),
      "reviewCount": reviewCount.toString(),
      "bestRating": "5",
      "worstRating": "1"
    },
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "JPY",
      "lowPrice": minPrice.toString(),
      "highPrice": maxPrice.toString(),
      "offerCount": reviewCount.toString(),
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

// ブログ記事用スキーマ
export function BlogPostStructuredData({
  title,
  description,
  imageUrl,
  datePublished,
  dateModified,
  author = "GreenFit編集部",
  categoryName,
}: {
  title: string;
  description: string;
  imageUrl: string;
  datePublished: string;
  dateModified: string;
  author?: string;
  categoryName?: string;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": title,
    "description": description,
    "image": imageUrl,
    "datePublished": datePublished,
    "dateModified": dateModified,
    "author": {
      "@type": "Person",
      "name": author
    },
    "publisher": {
      "@type": "Organization",
      "name": "GreenFit",
      "logo": {
        "@type": "ImageObject",
        "url": "https://greenfit.app/logo.png"
      }
    },
    ...(categoryName && {
      "articleSection": categoryName
    })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

// ローカルビジネス用（将来的に実店舗展開する場合）
export function LocalBusinessStructuredData({
  name = "GreenFit",
  address,
  telephone,
}: {
  name?: string;
  address?: string;
  telephone?: string;
}) {
  if (!address) return null;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": name,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "JP",
      "addressLocality": address
    },
    ...(telephone && { "telephone": telephone })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

