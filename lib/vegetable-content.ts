/**
 * 野菜個別ページの詳細コンテンツ
 * 育て方、Q&A、おすすめポイント等
 */

import { vegetables, generateSlug, getVegetableBySlug } from "./vegetable-database";
import type { Vegetable } from "./vegetable-database";

// 野菜詳細コンテンツの型定義
export interface VegetableDetailContent {
  // ヒーローセクション
  catchphrase: string;
  priceRange: string;
  harvestTime: string; // 収穫時期
  temperature: string; // 適温
  
  // こんな人におすすめ
  recommendedFor: string[];
  
  // 育て方ガイド
  careGuide: {
    basic: string;
    watering: string;
    placement: string;
    fertilizing: string; // 肥料
    commonMistakes: string[];
  };
  
  // Q&A
  faq: {
    question: string;
    answer: string;
  }[];
  
  // SEO用
  metaDescription: string;
  keywords: string[];
}

// 野菜詳細コンテンツデータベース
export const vegetableDetailContents: Record<string, VegetableDetailContent> = {
  "tomato": {
    catchphrase: "家庭菜園の定番！真っ赤な実が楽しみ",
    priceRange: "¥300〜¥1,500（苗）",
    harvestTime: "6月〜9月",
    temperature: "20℃〜30℃",
    recommendedFor: [
      "✓ 初めて野菜を育てる",
      "✓ 収穫の喜びを味わいたい",
      "✓ 日当たりの良いベランダがある",
      "✓ 料理に使いたい",
    ],
    careGuide: {
      basic: "トマトはナス科の野菜で、日当たりと水管理が重要です。支柱を立てて育てる必要があり、わき芽かきなどの手入れが必要ですが、真っ赤な実がなった時の喜びは格別です。",
      watering: "土の表面が乾いたら、株元にたっぷり水やりします。実がつき始めたら、水を控えめにすると甘みが増します。葉にかけると病気の原因になるので、株元に注ぎましょう。",
      placement: "日当たりが良く、風通しの良い場所が最適です。最低6時間以上の直射日光が必要です。ベランダの場合は、南向きが理想的です。",
      fertilizing: "植え付け時に元肥を入れ、実がつき始めたら追肥をします。2週間に1回程度、液体肥料を与えると良いでしょう。",
      commonMistakes: [
        "❌ 水のやりすぎで実が割れる → 実がついたら水を控えめに",
        "❌ わき芽を取らない → わき芽は摘み取って主枝を育てる",
        "❌ 支柱を立てない → 必ず支柱を立てて倒れないようにする",
      ],
    },
    faq: [
      {
        question: "実が割れてしまいます",
        answer: "水のやりすぎや急激な温度変化が原因です。実がついたら水を控えめにし、土の表面が乾いてから水やりしましょう。",
      },
      {
        question: "わき芽は必ず取らないといけませんか？",
        answer: "主枝を1本に絞る「1本仕立て」が一般的ですが、2本仕立てや3本仕立ても可能です。初心者は1本仕立てがおすすめです。",
      },
      {
        question: "花が咲かない",
        answer: "日当たり不足や肥料過多が原因の可能性があります。日当たりの良い場所に移動し、肥料を控えめにしてみましょう。",
      },
    ],
    metaDescription: "トマトの育て方、水やり、わき芽かき、収穫時期など、ベランダ菜園初心者向けに詳しく解説します。",
    keywords: ["トマト", "育て方", "ベランダ菜園", "家庭菜園", "わき芽かき", "収穫"],
  },
  
  "lettuce": {
    catchphrase: "初心者でも育てやすい！サラダに最適",
    priceRange: "¥200〜¥500（種）",
    harvestTime: "4月〜6月、9月〜11月",
    temperature: "15℃〜20℃",
    recommendedFor: [
      "✓ 初心者でも安心して育てたい",
      "✓ サラダに使いたい",
      "✓ 日当たりが少ないベランダ",
      "✓ 室内でも育てたい",
    ],
    careGuide: {
      basic: "レタスはキク科の野菜で、比較的育てやすく初心者におすすめです。半日陰でも育ち、室内でも育てられるので、ベランダ菜園の入門に最適です。",
      watering: "土の表面が乾いたらたっぷり水やりします。レタスは多湿を嫌うので、水のやりすぎに注意しましょう。葉に水がかからないよう、株元に注ぎます。",
      placement: "半日陰でも育ちますが、3時間以上の日当たりがあると良いでしょう。真夏の直射日光は避け、涼しい場所で育てます。",
      fertilizing: "植え付け時に元肥を入れます。成長が遅い場合は、2週間に1回程度、薄めた液体肥料を与えます。",
      commonMistakes: [
        "❌ 水のやりすぎで根腐れ → 土が乾いてから水やり",
        "❌ 暑すぎる場所に置く → 涼しい場所で管理",
        "❌ 収穫が遅れて苦くなる → 適期に収穫する",
      ],
    },
    faq: [
      {
        question: "葉が苦くなりました",
        answer: "収穫が遅れたか、暑すぎる環境が原因です。適期に収穫し、涼しい場所で育てましょう。",
      },
      {
        question: "室内でも育てられますか？",
        answer: "はい、LEDライトを使えば室内でも育てられます。窓辺の明るい場所でも育ちますが、徒長しないよう注意が必要です。",
      },
      {
        question: "いつ収穫すればいい？",
        answer: "外側の葉から順に摘み取る「かき取り収穫」か、株ごと収穫する方法があります。かき取り収穫なら長く楽しめます。",
      },
    ],
    metaDescription: "レタスの育て方、種まき、水やり、収穫方法を初心者向けに詳しく解説。室内でも育てられるベランダ菜園の入門野菜です。",
    keywords: ["レタス", "育て方", "ベランダ菜園", "初心者", "サラダ", "室内栽培"],
  },
  
  "basil": {
    catchphrase: "香り豊か！料理に大活躍のハーブ",
    priceRange: "¥200〜¥500（種）",
    harvestTime: "6月〜10月",
    temperature: "20℃〜30℃",
    recommendedFor: [
      "✓ ハーブを育ててみたい",
      "✓ 料理に使いたい",
      "✓ 香りを楽しみたい",
      "✓ 初心者でも育てやすいハーブ",
    ],
    careGuide: {
      basic: "バジルはシソ科のハーブで、トマトとの相性も良く、イタリア料理に欠かせません。摘芯を繰り返すことで、どんどん収穫できます。",
      watering: "土の表面が乾いたらたっぷり水やりします。バジルは水を好むので、夏場は毎日水やりが必要な場合もあります。",
      placement: "日当たりが良く、風通しの良い場所が最適です。最低4時間以上の直射日光が必要です。",
      fertilizing: "植え付け時に元肥を入れ、収穫が始まったら2週間に1回程度、液体肥料を与えます。",
      commonMistakes: [
        "❌ 花を咲かせてしまう → 花芽は摘み取って葉を育てる",
        "❌ 水不足で葉がしおれる → こまめに水やり",
        "❌ 摘芯をしない → 摘芯で収穫量が増える",
      ],
    },
    faq: [
      {
        question: "花が咲いてしまいました",
        answer: "花芽は早めに摘み取りましょう。花が咲くと葉が硬くなり、香りも落ちます。",
      },
      {
        question: "どんどん収穫できますか？",
        answer: "はい、摘芯を繰り返すことで、わき芽が伸びてどんどん収穫できます。収穫すればするほど、新しい葉が出てきます。",
      },
      {
        question: "冬越しはできますか？",
        answer: "バジルは一年草なので、冬には枯れます。種を取って来年また育てるか、室内で管理すれば少し長く楽しめます。",
      },
    ],
    metaDescription: "バジルの育て方、種まき、摘芯、収穫方法を詳しく解説。料理に使える香り豊かなハーブの育て方です。",
    keywords: ["バジル", "育て方", "ハーブ", "ベランダ菜園", "摘芯", "収穫"],
  },
};

// デフォルトコンテンツ
export const defaultVegetableContent: VegetableDetailContent = {
  catchphrase: "あなたのベランダで育てられる野菜",
  priceRange: "¥200〜¥1,000",
  harvestTime: "季節による",
  temperature: "15℃〜30℃",
  recommendedFor: [
    "✓ ベランダ菜園を始めたい",
    "✓ 新鮮な野菜を食べたい",
    "✓ 育てる楽しみを味わいたい",
  ],
  careGuide: {
    basic: "適切な環境で育てれば、初心者でも楽しめます。基本的な管理を守って、ベランダ菜園を楽しみましょう。",
    watering: "土の表面が乾いたらたっぷり水やりします。季節や環境に応じて調整してください。",
    placement: "日当たりの良い場所に置きましょう。野菜の種類によって必要な日当たり時間が異なります。",
    fertilizing: "植え付け時に元肥を入れ、成長に応じて追肥します。",
    commonMistakes: [
      "❌ 水のやりすぎ → 土が乾いてから水やり",
      "❌ 日当たり不足 → 日当たりの良い場所に移動",
      "❌ 肥料不足 → 適切なタイミングで追肥",
    ],
  },
  faq: [
    {
      question: "どれくらい収穫できますか？",
      answer: "野菜の種類や育て方によりますが、適切に管理すれば十分な収穫が期待できます。",
    },
    {
      question: "初心者でも育てられますか？",
      answer: "はい、基本的な水やりと日当たりの管理を守れば、初心者でも十分育てられます。",
    },
    {
      question: "冬の管理はどうすればいい？",
      answer: "寒さに弱い野菜が多いので、冬は室内に取り込むか、防寒対策をしましょう。",
    },
  ],
  metaDescription: "この野菜の育て方、水やり、収穫方法などを初心者向けに詳しく解説します。",
  keywords: ["ベランダ菜園", "育て方", "初心者"],
};

// コンテンツを取得
export function getVegetableContent(slug: string): VegetableDetailContent {
  return vegetableDetailContents[slug] || defaultVegetableContent;
}



