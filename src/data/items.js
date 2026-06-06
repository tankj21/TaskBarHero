export const rarities = [
  { name: 'Common', nameJp: 'コモン', color: '#9e9e9e', bg: 'bg-neutral-500/15', border: 'border-neutral-500/30', text: 'text-neutral-400' },
  { name: 'Uncommon', nameJp: 'アンコモン', color: '#4caf50', bg: 'bg-emerald-500/15', border: 'border-emerald-500/30', text: 'text-emerald-400' },
  { name: 'Rare', nameJp: 'レア', color: '#2196f3', bg: 'bg-blue-500/15', border: 'border-blue-500/30', text: 'text-blue-400' },
  { name: 'Legendary', nameJp: 'レジェンダリー', color: '#9c27b0', bg: 'bg-purple-500/15', border: 'border-purple-500/30', text: 'text-purple-400' },
  { name: 'Immortal', nameJp: 'イモータル', color: '#ff9800', bg: 'bg-orange-500/15', border: 'border-orange-500/30', text: 'text-orange-400' },
  { name: 'Arcana', nameJp: 'アルカナ', color: '#e91e63', bg: 'bg-pink-500/15', border: 'border-pink-500/30', text: 'text-pink-400' },
  { name: 'Beyond', nameJp: 'ビヨンド', color: '#00bcd4', bg: 'bg-cyan-500/15', border: 'border-cyan-500/30', text: 'text-cyan-400' },
  { name: 'Celestial', nameJp: 'セレスティアル', color: '#ffeb3b', bg: 'bg-yellow-500/15', border: 'border-yellow-500/30', text: 'text-yellow-400' },
  { name: 'Cosmic', nameJp: 'コズミック', color: '#d500f9', bg: 'bg-fuchsia-500/15', border: 'border-fuchsia-500/30', text: 'text-fuchsia-400' }
];

export const items = [
  {
    id: 'minor_ruby',
    name: 'Minor Ruby',
    nameJp: 'マイナー ルビー',
    rarity: 'Common',
    marketSlug: 'Minor Ruby',
    stats: {
      weapon: 'Fire Damage +2~3%',
      armor: 'Fire Resistance +5~10%',
      accessory: 'Attack Damage +1~2'
    },
    statsJp: {
      weapon: '火炎ダメージ +2~3%',
      armor: '火炎耐性 +5~10%',
      accessory: '攻撃力 +1~2'
    }
  },
  {
    id: 'minor_sapphire',
    name: 'Minor Sapphire',
    nameJp: 'マイナー サファイア',
    rarity: 'Common',
    marketSlug: 'Minor Sapphire',
    stats: {
      weapon: 'Cold Damage +2~3%',
      armor: 'Armor +25~50',
      accessory: 'Critical Chance +1~1.5%'
    },
    statsJp: {
      weapon: '冷気ダメージ +2~3%',
      armor: '防御力 +25~50',
      accessory: 'クリティカル率 +1~1.5%'
    }
  },
  {
    id: 'minor_topaz',
    name: 'Minor Topaz',
    nameJp: 'マイナー トパーズ',
    rarity: 'Common',
    marketSlug: 'Minor Topaz',
    stats: {
      weapon: 'Lightning Damage +2~3%',
      armor: 'Armor +100~150',
      accessory: 'Cast Speed +8~10%'
    },
    statsJp: {
      weapon: '電撃ダメージ +2~3%',
      armor: '防御力 +100~150',
      accessory: '詠唱速度 +8~10%'
    }
  },
  {
    id: 'minor_emerald',
    name: 'Minor Emerald',
    nameJp: 'マイナー エメラルド',
    rarity: 'Common',
    marketSlug: 'Minor Emerald',
    stats: {
      weapon: 'Attack Speed +5~6%',
      armor: 'Damage Absorption +10',
      accessory: 'Movement Speed +10~15%'
    },
    statsJp: {
      weapon: '攻撃速度 +5~6%',
      armor: '被ダメージ吸収 +10',
      accessory: '移動速度 +10~15%'
    }
  },
  {
    id: 'minor_amethyst',
    name: 'Minor Amethyst',
    nameJp: 'マイナー アメジスト',
    rarity: 'Common',
    marketSlug: 'Minor Amethyst',
    stats: {
      weapon: 'Physical Damage +2~3%',
      armor: 'Max HP +10~30',
      accessory: 'Cooldown Reduction +10~25%'
    },
    statsJp: {
      weapon: '物理ダメージ +2~3%',
      armor: '最大HP +10~30',
      accessory: 'クールダウン短縮 +10~25%'
    }
  },
  {
    id: 'obsidian_shard',
    name: 'Obsidian Shard',
    nameJp: '黒曜石の破片',
    rarity: 'Uncommon',
    marketSlug: 'Obsidian Shard',
    stats: {
      weapon: 'Attack Damage +3~6',
      armor: 'Block Chance +35~45%',
      accessory: 'Attack Damage +100~150'
    },
    statsJp: {
      weapon: '攻撃力 +3~6',
      armor: 'ブロック率 +35~45%',
      accessory: '攻撃力 +100~150'
    }
  },
  {
    id: 'coral_piece',
    name: 'Coral Piece',
    nameJp: '珊瑚の破片',
    rarity: 'Uncommon',
    marketSlug: 'Coral Piece',
    stats: {
      weapon: 'HP Per Hit +1~2',
      armor: 'HP Regen Per Sec +150~200',
      accessory: 'Life Leech +1.5~2.5%'
    },
    statsJp: {
      weapon: '打撃時HP回復 +1~2',
      armor: '秒間HP回復 +150~200',
      accessory: 'ライフスチール +1.5~2.5%'
    }
  },
  {
    id: 'jade_stone',
    name: 'Jade Stone',
    nameJp: '翡翠',
    rarity: 'Uncommon',
    marketSlug: 'Jade Stone',
    stats: {
      weapon: 'Critical Chance +2~2.5%',
      armor: 'Dodge Chance +35~45%',
      accessory: 'Attack Speed +5~6%'
    },
    statsJp: {
      weapon: 'クリティカル率 +2~2.5%',
      armor: '回避率 +35~45%',
      accessory: '攻撃速度 +5~6%'
    }
  },
  {
    id: 'amber_gem',
    name: 'Amber Gem',
    nameJp: '琥珀',
    rarity: 'Uncommon',
    marketSlug: 'Amber Gem',
    stats: {
      weapon: 'Critical Damage +20~25%',
      armor: 'Max HP +30~50',
      accessory: 'Critical Damage +15~20%'
    },
    statsJp: {
      weapon: 'クリティカルダメージ +20~25%',
      armor: '最大HP +30~50',
      accessory: 'クリティカルダメージ +15~20%'
    }
  },
  {
    id: 'ruby',
    name: 'Ruby',
    nameJp: 'ルビー',
    rarity: 'Rare',
    marketSlug: 'Ruby',
    stats: {
      weapon: 'Fire Damage +4~6%',
      armor: 'Fire Resistance +15~20%',
      accessory: 'Attack Damage +5~10'
    },
    statsJp: {
      weapon: '火炎ダメージ +4~6%',
      armor: '火炎耐性 +15~20%',
      accessory: '攻撃力 +5~10'
    }
  },
  {
    id: 'sapphire',
    name: 'Sapphire',
    nameJp: 'サファイア',
    rarity: 'Rare',
    marketSlug: 'Sapphire',
    stats: {
      weapon: 'Cold Damage +4~6%',
      armor: 'Armor +75~125',
      accessory: 'Critical Chance +2~2.5%'
    },
    statsJp: {
      weapon: '冷気ダメージ +4~6%',
      armor: '防御力 +75~125',
      accessory: 'クリティカル率 +2~2.5%'
    }
  },
  {
    id: 'topaz',
    name: 'Topaz',
    nameJp: 'トパーズ',
    rarity: 'Rare',
    marketSlug: 'Topaz',
    stats: {
      weapon: 'Lightning Damage +4~6%',
      armor: 'Armor +200~300',
      accessory: 'Cast Speed +12~15%'
    },
    statsJp: {
      weapon: '電撃ダメージ +4~6%',
      armor: '防御力 +200~300',
      accessory: '詠唱速度 +12~15%'
    }
  },
  {
    id: 'emerald',
    name: 'Emerald',
    nameJp: 'エメラルド',
    rarity: 'Rare',
    marketSlug: 'Emerald',
    stats: {
      weapon: 'Attack Speed +8~10%',
      armor: 'Damage Absorption +25',
      accessory: 'Movement Speed +18~22%'
    },
    statsJp: {
      weapon: '攻撃速度 +8~10%',
      armor: '被ダメージ吸収 +25',
      accessory: '移動速度 +18~22%'
    }
  },
  {
    id: 'amethyst',
    name: 'Amethyst',
    nameJp: 'アメジスト',
    rarity: 'Rare',
    marketSlug: 'Amethyst',
    stats: {
      weapon: 'Physical Damage +4~6%',
      armor: 'Max HP +40~80',
      accessory: 'Cooldown Reduction +25~40%'
    },
    statsJp: {
      weapon: '物理ダメージ +4~6%',
      armor: '最大HP +40~80',
      accessory: 'クールダウン短縮 +25~40%'
    }
  },
  {
    id: 'crystal_quartz',
    name: 'Crystal Quartz',
    nameJp: 'クリスタル クォーツ',
    rarity: 'Legendary',
    marketSlug: 'Crystal Quartz',
    stats: {
      weapon: 'Critical Chance +3~3.5%',
      armor: 'Dodge Chance +50~60%',
      accessory: 'Movement Speed +22~28%'
    },
    statsJp: {
      weapon: 'クリティカル率 +3~3.5%',
      armor: '回避率 +50~60%',
      accessory: '移動速度 +22~28%'
    }
  },
  {
    id: 'diamond',
    name: 'Diamond',
    nameJp: 'ダイヤモンド',
    rarity: 'Immortal',
    marketSlug: 'Diamond',
    stats: {
      weapon: 'Attack Damage +15~30',
      armor: 'All Elemental Resistance +13~15%',
      accessory: 'Area of Effect +12~14%'
    },
    statsJp: {
      weapon: '攻撃力 +15~30',
      armor: '全属性耐性 +13~15%',
      accessory: '効果範囲 +12~14%'
    }
  },
  {
    id: 'opal',
    name: 'Opal',
    nameJp: 'オパール',
    rarity: 'Immortal',
    marketSlug: 'Opal',
    stats: {
      weapon: 'Attack Speed +11~13%',
      armor: 'Max HP +170~200',
      accessory: 'HP Regen Per Sec +300~400'
    },
    statsJp: {
      weapon: '攻撃速度 +11~13%',
      armor: '最大HP +170~200',
      accessory: '秒間HP回復 +300~400'
    }
  },
  {
    id: 'lapis_lazuli',
    name: 'Lapis Lazuli',
    nameJp: 'ラピスラズリ',
    rarity: 'Immortal',
    marketSlug: 'Lapis Lazuli',
    stats: {
      weapon: 'Critical Chance +3.5~4%',
      armor: 'Dodge Chance +70~90%',
      accessory: 'Movement Speed +30~35%'
    },
    statsJp: {
      weapon: 'クリティカル率 +3.5~4%',
      armor: '回避率 +70~90%',
      accessory: '移動速度 +30~35%'
    }
  },
  {
    id: 'black_pearl',
    name: 'Black Pearl',
    nameJp: 'ブラックパール',
    rarity: 'Immortal',
    marketSlug: 'Black Pearl',
    stats: {
      weapon: 'Area of Effect +14~17%',
      armor: 'Block Chance +70~90%',
      accessory: 'Cast Speed +16~20%'
    },
    statsJp: {
      weapon: '効果範囲 +14~17%',
      armor: 'ブロック率 +70~90%',
      accessory: '詠唱速度 +16~20%'
    }
  },
  {
    id: 'arcane_crystal',
    name: 'Arcane Crystal',
    nameJp: 'アルケインクリスタル',
    rarity: 'Arcana',
    marketSlug: 'Arcane Crystal',
    stats: {
      weapon: 'Cast Speed +25~30%',
      armor: 'Cooldown Reduction +8.5~10%',
      accessory: 'Critical Damage +40~50%'
    },
    statsJp: {
      weapon: '詠唱速度 +25~30%',
      armor: 'クールダウン短縮 +8.5~10%',
      accessory: 'クリティカルダメージ +40~50%'
    }
  },
  {
    id: 'mystic_topaz',
    name: 'Mystic Topaz',
    nameJp: 'ミスティック トパーズ',
    rarity: 'Arcana',
    marketSlug: 'Mystic Topaz',
    stats: {
      weapon: 'Lightning Damage +8~10%',
      armor: 'Lightning Resistance +30~35%',
      accessory: 'Cast Speed +20~25%'
    },
    statsJp: {
      weapon: '電撃ダメージ +8~10%',
      armor: '電撃耐性 +30~35%',
      accessory: '詠唱速度 +20~25%'
    }
  },
  {
    id: 'enchanted_ruby',
    name: 'Enchanted Ruby',
    nameJp: 'エンチャント ルビー',
    rarity: 'Arcana',
    marketSlug: 'Enchanted Ruby',
    stats: {
      weapon: 'Fire Damage +8~10%',
      armor: 'Fire Resistance +30~35%',
      accessory: 'Attack Damage +15~30'
    },
    statsJp: {
      weapon: '火炎ダメージ +8~10%',
      armor: '火炎耐性 +30~35%',
      accessory: '攻撃力 +15~30'
    }
  },
  {
    id: 'starlight_sapphire',
    name: 'Starlight Sapphire',
    nameJp: 'スターライト サファイア',
    rarity: 'Arcana',
    marketSlug: 'Starlight Sapphire',
    stats: {
      weapon: 'Cold Damage +8~10%',
      armor: 'Cold Resistance +30~35%',
      accessory: 'Critical Chance +3.5~4%'
    },
    statsJp: {
      weapon: '冷気ダメージ +8~10%',
      armor: '冷気耐性 +30~35%',
      accessory: 'クリティカル率 +3.5~4%'
    }
  },
  {
    id: 'void_opal',
    name: 'Void Opal',
    nameJp: 'ヴォイド オパール',
    rarity: 'Beyond',
    marketSlug: 'Void Opal',
    stats: {
      weapon: 'Cooldown Reduction +11.5~13%',
      armor: 'Max HP +250~300',
      accessory: 'Max HP +180~210'
    },
    statsJp: {
      weapon: 'クールダウン短縮 +11.5~13%',
      armor: '最大HP +250~300',
      accessory: '最大HP +180~210'
    }
  },
  {
    id: 'astral_diamond',
    name: 'Astral Diamond',
    nameJp: 'アストラル ダイヤモンド',
    rarity: 'Beyond',
    marketSlug: 'Astral Diamond',
    stats: {
      weapon: 'Attack Damage +50~100',
      armor: 'All Elemental Resistance +17~19%',
      accessory: 'Area of Effect +17~20%'
    },
    statsJp: {
      weapon: '攻撃力 +50~100',
      armor: '全属性耐性 +17~19%',
      accessory: '効果範囲 +17~20%'
    }
  },
  {
    id: 'phantom_emerald',
    name: 'Phantom Emerald',
    nameJp: 'ファントム エメラルド',
    rarity: 'Beyond',
    marketSlug: 'Phantom Emerald',
    stats: {
      weapon: 'Attack Speed +15~17%',
      armor: 'Chaos Resistance +35~40%',
      accessory: 'Movement Speed +40~45%'
    },
    statsJp: {
      weapon: '攻撃速度 +15~17%',
      armor: 'カオス耐性 +35~40%',
      accessory: '移動速度 +40~45%'
    }
  },
  {
    id: 'twilight_amethyst',
    name: 'Twilight Amethyst',
    nameJp: 'トワイライト アメジスト',
    rarity: 'Beyond',
    marketSlug: 'Twilight Amethyst',
    stats: {
      weapon: 'Physical Damage +10~13%',
      armor: 'Max HP +180~210',
      accessory: 'Cooldown Reduction +8.5~10%'
    },
    statsJp: {
      weapon: '物理ダメージ +10~13%',
      armor: '最大HP +180~210',
      accessory: 'クールダウン短縮 +8.5~10%'
    }
  },
  {
    id: 'celestial_pearl',
    name: 'Celestial Pearl',
    nameJp: 'セレスティアル パール',
    rarity: 'Celestial',
    marketSlug: 'Celestial Pearl',
    stats: {
      weapon: 'Critical Chance +5~5.5%',
      armor: 'Damage Absorption +40~50',
      accessory: 'Critical Chance +4~4.5%'
    },
    statsJp: {
      weapon: 'クリティカル率 +5~5.5%',
      armor: '被ダメージ吸収 +40~50',
      accessory: 'クリティカル率 +4~4.5%'
    }
  },
  {
    id: 'dragonite_crystal',
    name: 'Dragonite Crystal',
    nameJp: 'ドラゴナイト クリスタル',
    rarity: 'Celestial',
    marketSlug: 'Dragonite Crystal',
    stats: {
      weapon: 'Critical Damage +80~100%',
      armor: 'Armor +450~500',
      accessory: 'Critical Damage +60~80%'
    },
    statsJp: {
      weapon: 'クリティカルダメージ +80~100%',
      armor: '防御力 +450~500',
      accessory: 'クリティカルダメージ +60~80%'
    }
  },
  {
    id: 'ethereal_gem',
    name: 'Ethereal Gem',
    nameJp: 'エーテル ジェム',
    rarity: 'Cosmic',
    marketSlug: 'Ethereal Gem',
    stats: {
      weapon: 'Multistrike +1',
      armor: 'Damage Reduction +140~160%',
      accessory: 'Basic Attack Req. -1'
    },
    statsJp: {
      weapon: 'マルチストライク +1',
      armor: '被ダメージ軽減 +140~160%',
      accessory: '通常攻撃条件緩和 -1'
    }
  },
  {
    id: 'chaos_diamond',
    name: 'Chaos Diamond',
    nameJp: 'カオス ダイヤモンド',
    rarity: 'Cosmic',
    marketSlug: 'Chaos Diamond',
    stats: {
      weapon: 'Projectile Count +1',
      armor: 'All Elemental Resistance +25~30%',
      accessory: 'Critical Damage +100~150%'
    },
    statsJp: {
      weapon: '投射物数 +1',
      armor: '全属性耐性 +25~30%',
      accessory: 'クリティカルダメージ +100~150%'
    }
  }
];
