/**
 * 野菜シミュレーター用の概算データ
 * ベランダ栽培を想定した初期コスト、収穫量、価格の目安
 */

export interface VegetableSimulatorData {
  // 初期コスト（1株あたり）
  initialCost: {
    seedOrSeedling: number; // 種/苗
    soil: number; // 土
    fertilizer: number; // 肥料
    planter: number; // プランター
    other: number; // その他
  };
  // 収穫量（ベランダ想定、1株あたり）
  harvestAmount: number;
  harvestUnit: string; // 個、本、gなど
  // 価格（概算、1単位あたり）
  pricePerUnit: number;
}

export const vegetableSimulatorData: Record<string, VegetableSimulatorData> = {
  "トマト": {
    initialCost: {
      seedOrSeedling: 300,
      soil: 500,
      fertilizer: 300,
      planter: 800,
      other: 200,
    },
    harvestAmount: 20,
    harvestUnit: "個",
    pricePerUnit: 50,
  },
  "ナス": {
    initialCost: {
      seedOrSeedling: 300,
      soil: 500,
      fertilizer: 300,
      planter: 800,
      other: 200,
    },
    harvestAmount: 15,
    harvestUnit: "本",
    pricePerUnit: 80,
  },
  "ピーマン": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 300,
      planter: 800,
      other: 200,
    },
    harvestAmount: 25,
    harvestUnit: "個",
    pricePerUnit: 30,
  },
  "キュウリ": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 300,
      planter: 800,
      other: 200,
    },
    harvestAmount: 20,
    harvestUnit: "本",
    pricePerUnit: 60,
  },
  "レタス": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 3,
    harvestUnit: "株",
    pricePerUnit: 200,
  },
  "小松菜": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 500,
    harvestUnit: "g",
    pricePerUnit: 2,
  },
  "ほうれん草": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 400,
    harvestUnit: "g",
    pricePerUnit: 2,
  },
  "ルッコラ": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 200,
    harvestUnit: "g",
    pricePerUnit: 3,
  },
  "イチゴ": {
    initialCost: {
      seedOrSeedling: 500,
      soil: 500,
      fertilizer: 300,
      planter: 800,
      other: 200,
    },
    harvestAmount: 30,
    harvestUnit: "個",
    pricePerUnit: 40,
  },
  "ミニトマト": {
    initialCost: {
      seedOrSeedling: 300,
      soil: 500,
      fertilizer: 300,
      planter: 800,
      other: 200,
    },
    harvestAmount: 100,
    harvestUnit: "個",
    pricePerUnit: 20,
  },
  "バジル": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 200,
    harvestUnit: "g",
    pricePerUnit: 5,
  },
  "リーフレタス": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 3,
    harvestUnit: "株",
    pricePerUnit: 200,
  },
  "ラディッシュ": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 20,
    harvestUnit: "個",
    pricePerUnit: 15,
  },
  "シソ": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 100,
    harvestUnit: "枚",
    pricePerUnit: 1,
  },
  "ニラ": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 300,
    harvestUnit: "g",
    pricePerUnit: 3,
  },
  "オクラ": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 300,
      planter: 800,
      other: 200,
    },
    harvestAmount: 30,
    harvestUnit: "本",
    pricePerUnit: 40,
  },
  "ネギ": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 20,
    harvestUnit: "本",
    pricePerUnit: 30,
  },
  "モロヘイヤ": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 500,
    harvestUnit: "g",
    pricePerUnit: 2,
  },
  "ツルムラサキ": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 400,
    harvestUnit: "g",
    pricePerUnit: 3,
  },
  "インゲン": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 300,
      planter: 800,
      other: 200,
    },
    harvestAmount: 500,
    harvestUnit: "g",
    pricePerUnit: 3,
  },
  "エダマメ": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 300,
      planter: 800,
      other: 200,
    },
    harvestAmount: 200,
    harvestUnit: "g",
    pricePerUnit: 5,
  },
  "カブ": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 10,
    harvestUnit: "個",
    pricePerUnit: 30,
  },
  "チンゲンサイ": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 5,
    harvestUnit: "株",
    pricePerUnit: 100,
  },
  "ミズナ": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 300,
    harvestUnit: "g",
    pricePerUnit: 3,
  },
  "サニーレタス": {
    initialCost: {
      seedOrSeedling: 200,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 3,
    harvestUnit: "株",
    pricePerUnit: 200,
  },
  "コマツナ": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 500,
    harvestUnit: "g",
    pricePerUnit: 2,
  },
  "水菜": {
    initialCost: {
      seedOrSeedling: 150,
      soil: 500,
      fertilizer: 200,
      planter: 600,
      other: 100,
    },
    harvestAmount: 300,
    harvestUnit: "g",
    pricePerUnit: 3,
  },
};

// デフォルト値（野菜が選択されていない場合）
export const defaultSimulatorData: VegetableSimulatorData = {
  initialCost: {
    seedOrSeedling: 200,
    soil: 500,
    fertilizer: 250,
    planter: 700,
    other: 150,
  },
  harvestAmount: 0,
  harvestUnit: "個",
  pricePerUnit: 0,
};

