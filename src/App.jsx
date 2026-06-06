import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ExternalLink, 
  Info, 
  RefreshCw, 
  Sword, 
  Shield, 
  Gem, 
  HelpCircle, 
  Trash2, 
  AlertTriangle,
  BookOpen,
  Filter
} from 'lucide-react';
import { items, rarities } from './data/items';

function App() {
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRarities, setSelectedRarities] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('all'); // 'all', 'weapon', 'armor', 'accessory'
  const [selectedEffect, setSelectedEffect] = useState('all'); // Filter by effect types
  const [showGuides, setShowGuides] = useState(true);

  // Simulator States
  const [simGearType, setSimGearType] = useState('weapon'); // 'weapon', 'armor', 'accessory'
  const [slot1Item, setSlot1Item] = useState(null);
  const [slot2Item, setSlot2Item] = useState(null);
  const [activeSimSlot, setActiveSimSlot] = useState(null); // null, 1, 2

  // Reset Filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedRarities([]);
    setSelectedSlot('all');
    setSelectedEffect('all');
  };

  // Get all unique effects for the dropdown filter
  const allEffectsList = useMemo(() => {
    const effects = new Set();
    items.forEach(item => {
      // Collect words from JP stats to categorize them simply
      const statKeys = ['weapon', 'armor', 'accessory'];
      statKeys.forEach(key => {
        const text = item.statsJp[key] || '';
        if (text && text !== 'N/A') {
          // Extract general effect names (e.g. 火炎, 冷気, 物理, クリティカル, 防御力, HP, コールダウン, 攻撃速度)
          if (text.includes('火炎')) effects.add('火炎属性 (Fire)');
          if (text.includes('冷気')) effects.add('冷気属性 (Cold)');
          if (text.includes('電撃') || text.includes('雷')) effects.add('電撃属性 (Lightning)');
          if (text.includes('物理')) effects.add('物理属性 (Physical)');
          if (text.includes('クリティカル')) effects.add('クリティカル (Critical)');
          if (text.includes('速度') || text.includes('詠唱')) effects.add('速度系 (Speed)');
          if (text.includes('HP') || text.includes('最大HP')) effects.add('HP回復/上限 (HP)');
          if (text.includes('防御') || text.includes('被ダメージ') || text.includes('耐性') || text.includes('ブロック') || text.includes('回避')) {
            effects.add('防御・耐性 (Defense/Resist)');
          }
          if (text.includes('攻撃力') || text.includes('ダメージ')) effects.add('攻撃・ダメージ (Damage)');
          if (text.includes('クールダウン')) effects.add('クールダウン短縮 (CDR)');
        }
      });
    });
    return Array.from(effects).sort();
  }, []);

  // Check if an item matches the selected effect filter
  const matchesEffectFilter = (item, effect) => {
    if (effect === 'all') return true;
    
    // Check weapon, armor, accessory stats
    const checkText = (slotType) => {
      const text = item.statsJp[slotType] || '';
      if (effect.includes('火炎') && text.includes('火炎')) return true;
      if (effect.includes('冷気') && text.includes('冷気')) return true;
      if (effect.includes('電撃') && (text.includes('電撃') || text.includes('雷'))) return true;
      if (effect.includes('物理') && text.includes('物理')) return true;
      if (effect.includes('クリティカル') && text.includes('クリティカル')) return true;
      if (effect.includes('速度') && (text.includes('速度') || text.includes('詠唱'))) return true;
      if (effect.includes('HP') && (text.includes('HP') || text.includes('最大HP'))) return true;
      if (effect.includes('防御') && (text.includes('防御') || text.includes('被ダメージ') || text.includes('耐性') || text.includes('ブロック') || text.includes('回避'))) return true;
      if (effect.includes('攻撃') && (text.includes('攻撃力') || text.includes('ダメージ'))) return true;
      if (effect.includes('クールダウン') && text.includes('クールダウン')) return true;
      return false;
    };

    if (selectedSlot === 'all') {
      return checkText('weapon') || checkText('armor') || checkText('accessory');
    } else {
      return checkText(selectedSlot);
    }
  };

  // Toggle Rarity selection
  const handleToggleRarity = (rarityName) => {
    if (selectedRarities.includes(rarityName)) {
      setSelectedRarities(selectedRarities.filter(r => r !== rarityName));
    } else {
      setSelectedRarities([...selectedRarities, rarityName]);
    }
  };

  // Filter items based on user inputs
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // 1. Search term match
      const searchLower = searchTerm.toLowerCase();
      const nameMatch = item.name.toLowerCase().includes(searchLower) || item.nameJp.includes(searchTerm);
      
      // 2. Rarity filter match
      const rarityMatch = selectedRarities.length === 0 || selectedRarities.includes(item.rarity);
      
      // 3. Slot filter match (Must have a valid stat in that slot)
      let slotMatch = true;
      if (selectedSlot !== 'all') {
        const slotStat = item.stats[selectedSlot];
        slotMatch = slotStat && slotStat !== 'N/A' && slotStat !== '—';
      }

      // 4. Effect type match
      const effectMatch = matchesEffectFilter(item, selectedEffect);

      return nameMatch && rarityMatch && slotMatch && effectMatch;
    });
  }, [searchTerm, selectedRarities, selectedSlot, selectedEffect]);

  // Find item configuration by rarity name
  const getRarityConfig = (rarityName) => {
    return rarities.find(r => r.name === rarityName) || { color: '#9e9e9e', bg: 'bg-neutral-500/15', border: 'border-neutral-500/30', text: 'text-neutral-400' };
  };

  // Simulator helper to clear slot
  const handleClearSimSlot = (slotNumber) => {
    if (slotNumber === 1) setSlot1Item(null);
    if (slotNumber === 2) setSlot2Item(null);
    setActiveSimSlot(null);
  };

  // Simulator helper to assign item to slot
  const handleSelectSimItem = (item) => {
    if (activeSimSlot === 1) {
      setSlot1Item(item);
    } else if (activeSimSlot === 2) {
      setSlot2Item(item);
    }
    setActiveSimSlot(null);
  };

  // Calculate simulated cumulative stats
  const simulatedStats = useMemo(() => {
    const summary = [];
    const collectStats = (item) => {
      if (!item) return;
      const statText = item.statsJp[simGearType];
      if (statText && statText !== 'N/A' && statText !== '—') {
        summary.push({
          name: item.nameJp,
          rarity: item.rarity,
          text: statText
        });
      }
    };
    collectStats(slot1Item);
    collectStats(slot2Item);
    return summary;
  }, [slot1Item, slot2Item, simGearType]);

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 20px' }}>
      
      {/* Header Area */}
      <header className="animate-fade-in" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent-purple)', fontWeight: 'bold', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
          <Gem className="animate-float" size={18} /> TaskBarHero Database Helper
        </div>
        <h1 className="gradient-title" style={{ fontSize: '48px', fontWeight: '900', marginBottom: '16px' }}>
          装飾素材データベース
        </h1>
        <p style={{ color: 'var(--text-sub)', fontSize: '16px', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
          「TBH: Task Bar Hero」に登場する全31種類の装飾用宝石・石版のステータス効果を網羅。
          ビルドの検討、スロットシミュレーション、Steamコミュニティマーケットでの取引にご活用ください。
        </p>

        {/* Dashboard Quick Stats */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '24px' }}>
          <div className="glass-panel" style={{ padding: '12px 24px', textAlign: 'center', minWidth: '130px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--accent-purple)' }}>31</div>
            <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>収録装飾素材</div>
          </div>
          <div className="glass-panel" style={{ padding: '12px 24px', textAlign: 'center', minWidth: '130px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--accent-cyan)' }}>9</div>
            <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>レアリティ階級</div>
          </div>
          <div className="glass-panel" style={{ padding: '12px 24px', textAlign: 'center', minWidth: '130px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--accent-emerald)' }}>3</div>
            <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>部位対応ステータス</div>
          </div>
          <button 
            className="btn-secondary" 
            onClick={() => setShowGuides(!showGuides)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', height: '54px' }}
          >
            <BookOpen size={16} /> {showGuides ? 'ガイドを閉じる' : 'ゲームガイドを開く'}
          </button>
        </div>
      </header>

      {/* Info and Guides Section */}
      {showGuides && (
        <section className="glass-panel animate-fade-in delay-1" style={{ padding: '24px', marginBottom: '40px', borderLeft: '4px solid var(--accent-purple)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <Info style={{ color: 'var(--accent-purple)' }} />
            <h2 style={{ fontSize: '20px', fontWeight: '700' }}>Task Bar Hero 装飾システム基礎知識</h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            <div>
              <h3 style={{ fontSize: '15px', color: 'white', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ display: 'block', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-purple)' }}></span>
                装飾の解放と方法
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: '1.5' }}>
                ヒーローキューブレベルが<strong>Lv.8</strong>に達すると装備の「装飾」機能が解放されます。ゴールドと装飾用素材を消費することで、装備のスロットにランダムな数値幅の補正効果をセットできます。
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '15px', color: 'white', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ display: 'block', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-cyan)' }}></span>
                スロットの解放数
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: '1.5' }}>
                装備のレアリティが「レア」のアイテムは<strong>1つ</strong>、「レジェンダリー」「イモータル」「アルカナ」「ビヨンド」「セレスティアル」「コズミック」は<strong>最大2つ</strong>の装飾スロットを持ちます。
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '15px', color: 'var(--accent-rose)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={15} />
                装飾の除去と素材消失
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: '1.5' }}>
                キューブレベル<strong>Lv.10</strong>で解放される「除去」機能を使えば、スロットから効果を取り除いて別の宝石をセットし直せますが、<strong>一度使用した装飾素材は返還されず破壊される</strong>ため十分ご注意ください。
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '15px', color: 'white', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ display: 'block', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-emerald)' }}></span>
                マーケットと郵便システム
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: '1.5' }}>
                Steamマーケット等で売買したアイテムは、ゲームの右上にある<strong>メール（手紙）アイコン</strong>からゲーム内インベントリに回収できます。また、手元のアイテムをマーケットに出すには、左上にある<strong>船のアイコン（貿易船）</strong>を使用します。
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Interactive Simulator Section */}
      <section className="glass-panel animate-fade-in delay-2" style={{ padding: '24px', marginBottom: '40px', background: 'linear-gradient(to bottom right, rgba(22, 25, 38, 0.8), rgba(13, 15, 23, 0.9))' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--accent-cyan)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Interactive Tool</div>
            <h2 style={{ fontSize: '22px', fontWeight: '800' }}>装備装飾シミュレーター</h2>
          </div>
          
          {/* Simulator Gear Selector */}
          <div style={{ display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <button 
              className={`btn-secondary ${simGearType === 'weapon' ? 'active' : ''}`}
              onClick={() => { setSimGearType('weapon'); setSlot1Item(null); setSlot2Item(null); setActiveSimSlot(null); }}
              style={{ padding: '6px 16px', fontSize: '13px', border: 'none', background: simGearType === 'weapon' ? 'var(--accent-purple)' : 'transparent', color: simGearType === 'weapon' ? 'white' : 'var(--text-sub)' }}
            >
              <Sword size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> 武器 (Weapon)
            </button>
            <button 
              className={`btn-secondary ${simGearType === 'armor' ? 'active' : ''}`}
              onClick={() => { setSimGearType('armor'); setSlot1Item(null); setSlot2Item(null); setActiveSimSlot(null); }}
              style={{ padding: '6px 16px', fontSize: '13px', border: 'none', background: simGearType === 'armor' ? 'var(--accent-purple)' : 'transparent', color: simGearType === 'armor' ? 'white' : 'var(--text-sub)' }}
            >
              <Shield size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> 防具 (Armor)
            </button>
            <button 
              className={`btn-secondary ${simGearType === 'accessory' ? 'active' : ''}`}
              onClick={() => { setSimGearType('accessory'); setSlot1Item(null); setSlot2Item(null); setActiveSimSlot(null); }}
              style={{ padding: '6px 16px', fontSize: '13px', border: 'none', background: simGearType === 'accessory' ? 'var(--accent-purple)' : 'transparent', color: simGearType === 'accessory' ? 'white' : 'var(--text-sub)' }}
            >
              <Gem size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> 装飾品 (Accessory)
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', alignItems: 'center' }}>
          
          {/* Left: Interactive slots */}
          <div className="flex-center" style={{ gap: '32px', background: 'rgba(0,0,0,0.15)', padding: '30px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.02)' }}>
            
            {/* Slot 1 */}
            <div style={{ textAlign: 'center' }}>
              <div 
                className={`simulator-slot ${slot1Item ? 'active' : ''} ${activeSimSlot === 1 ? 'glow-box' : ''}`}
                style={{ 
                  '--slot-color': slot1Item ? getRarityConfig(slot1Item.rarity).color : 'transparent',
                  '--slot-glow': slot1Item ? `${getRarityConfig(slot1Item.rarity).color}88` : 'transparent',
                  borderColor: activeSimSlot === 1 ? 'var(--accent-purple)' : undefined
                }}
                onClick={() => setActiveSimSlot(activeSimSlot === 1 ? null : 1)}
              >
                {slot1Item ? (
                  <div style={{ fontSize: '11px', fontWeight: 'bold', color: getRarityConfig(slot1Item.rarity).color, textAlign: 'center', padding: '4px' }}>
                    {slot1Item.nameJp.split(' ').join('\n')}
                  </div>
                ) : (
                  <span style={{ fontSize: '20px', color: 'rgba(255,255,255,0.2)' }}>1</span>
                )}

                {slot1Item && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleClearSimSlot(1); }}
                    style={{ position: 'absolute', top: '-6px', right: '-6px', background: '#ef4444', border: 'none', color: 'white', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '10px' }}
                  >
                    ×
                  </button>
                )}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-sub)', marginTop: '8px' }}>スロット 1</div>
            </div>

            {/* Link line */}
            <div style={{ height: '2px', width: '40px', background: 'rgba(255,255,255,0.1)' }}></div>

            {/* Slot 2 */}
            <div style={{ textAlign: 'center' }}>
              <div 
                className={`simulator-slot ${slot2Item ? 'active' : ''} ${activeSimSlot === 2 ? 'glow-box' : ''}`}
                style={{ 
                  '--slot-color': slot2Item ? getRarityConfig(slot2Item.rarity).color : 'transparent',
                  '--slot-glow': slot2Item ? `${getRarityConfig(slot2Item.rarity).color}88` : 'transparent',
                  borderColor: activeSimSlot === 2 ? 'var(--accent-purple)' : undefined
                }}
                onClick={() => setActiveSimSlot(activeSimSlot === 2 ? null : 2)}
              >
                {slot2Item ? (
                  <div style={{ fontSize: '11px', fontWeight: 'bold', color: getRarityConfig(slot2Item.rarity).color, textAlign: 'center', padding: '4px' }}>
                    {slot2Item.nameJp.split(' ').join('\n')}
                  </div>
                ) : (
                  <span style={{ fontSize: '20px', color: 'rgba(255,255,255,0.2)' }}>2</span>
                )}

                {slot2Item && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleClearSimSlot(2); }}
                    style={{ position: 'absolute', top: '-6px', right: '-6px', background: '#ef4444', border: 'none', color: 'white', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '10px' }}
                  >
                    ×
                  </button>
                )}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-sub)', marginTop: '8px' }}>スロット 2</div>
            </div>

          </div>

          {/* Right: Calculated Stats Display */}
          <div style={{ minHeight: '130px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: '13px', color: 'var(--text-sub)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>シミュレート結果の追加ステータス:</span>
            </div>
            
            {simulatedStats.length === 0 ? (
              <div style={{ padding: '20px', border: '1px dashed rgba(255,255,255,0.06)', borderRadius: '10px', textAlign: 'center', color: 'var(--text-dark)', fontSize: '13px' }}>
                スロットをクリックして装飾素材を選択してください。
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {simulatedStats.map((stat, i) => (
                  <div key={i} className="flex-between" style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                    <span style={{ fontSize: '13px', color: getRarityConfig(stat.rarity).color, fontWeight: 'bold' }}>
                      {stat.name}
                    </span>
                    <span style={{ fontSize: '14px', color: '#34d399', fontWeight: 'bold' }}>
                      {stat.text}
                    </span>
                  </div>
                ))}
                
                <div style={{ marginTop: '10px', padding: '8px', background: 'rgba(52, 211, 153, 0.05)', border: '1px solid rgba(52, 211, 153, 0.2)', borderRadius: '6px', fontSize: '11px', color: '#a7f3d0', textAlign: 'center' }}>
                  ※各効果の数値は装飾実行時にランダムで決定されます。
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Active Selection Dialog inside simulator */}
        {activeSimSlot !== null && (
          <div className="animate-fade-in" style={{ marginTop: '24px', padding: '16px', background: 'rgba(0,0,0,0.4)', borderRadius: '12px', border: '1px solid var(--accent-purple)' }}>
            <div className="flex-between" style={{ marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', fontWeight: 'bold', color: 'var(--accent-purple)' }}>
                スロット {activeSimSlot} にセットする装飾を選択してください：
              </span>
              <button 
                className="btn-secondary" 
                onClick={() => setActiveSimSlot(null)}
                style={{ padding: '4px 10px', fontSize: '11px' }}
              >
                キャンセル
              </button>
            </div>
            
            {/* Horizontal scrolling lists by rarity */}
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', scrollbarWidth: 'thin' }}>
              {items
                .filter(item => item.stats[simGearType] && item.stats[simGearType] !== 'N/A' && item.stats[simGearType] !== '—')
                .map(item => {
                  const cfg = getRarityConfig(item.rarity);
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectSimItem(item)}
                      style={{ 
                        flexShrink: 0,
                        background: 'rgba(255,255,255,0.03)',
                        border: `1px solid ${cfg.color}33`,
                        color: 'white',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        transition: 'var(--transition-smooth)'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = cfg.color; e.currentTarget.style.background = `${cfg.color}11`; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${cfg.color}33`; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                    >
                      <div style={{ color: cfg.color, fontWeight: 'bold', fontSize: '10px', textTransform: 'uppercase', marginBottom: '2px' }}>{item.rarity}</div>
                      <div>{item.nameJp}</div>
                      <div style={{ fontSize: '10px', color: 'var(--text-sub)', marginTop: '2px' }}>{item.statsJp[simGearType]}</div>
                    </button>
                  );
                })}
            </div>
          </div>
        )}
      </section>

      {/* Main Content Area (Filters + Grid) */}
      <main style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '30px', alignItems: 'start' }}>
        
        {/* Sidebar Filters */}
        <aside className="glass-panel" style={{ padding: '20px', position: 'sticky', top: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="flex-between">
            <h3 style={{ fontSize: '16px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Filter size={16} /> フィルター設定
            </h3>
            <button 
              onClick={handleResetFilters}
              style={{ background: 'none', border: 'none', color: 'var(--accent-purple)', fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <RefreshCw size={12} /> リセット
            </button>
          </div>

          {/* Search Input */}
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-sub)', marginBottom: '6px', display: 'block' }}>キーワード検索</label>
            <div style={{ position: 'relative' }}>
              <Search style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dark)' }} size={16} />
              <input 
                type="text" 
                placeholder="ルビー, Amethyst..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Slot Filter */}
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-sub)', marginBottom: '8px', display: 'block' }}>部位 (Equipment Slot)</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {[
                { value: 'all', label: 'すべて (All Slots)' },
                { value: 'weapon', label: '武器 (Weapon)' },
                { value: 'armor', label: '防具 (Armor)' },
                { value: 'accessory', label: '装飾品 (Accessory)' }
              ].map(slot => (
                <button
                  key={slot.value}
                  onClick={() => setSelectedSlot(slot.value)}
                  style={{
                    textAlign: 'left',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: selectedSlot === slot.value ? 'var(--accent-purple)' : 'transparent',
                    background: selectedSlot === slot.value ? 'rgba(139, 92, 246, 0.1)' : 'rgba(255,255,255,0.01)',
                    color: selectedSlot === slot.value ? 'white' : 'var(--text-sub)',
                    fontSize: '13px',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  {slot.label}
                </button>
              ))}
            </div>
          </div>

          {/* Effect category filter */}
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-sub)', marginBottom: '6px', display: 'block' }}>効果のカテゴリー (Effect Type)</label>
            <select
              value={selectedEffect}
              onChange={(e) => setSelectedEffect(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-color)',
                padding: '10px 12px',
                borderRadius: '8px',
                color: 'white',
                outline: 'none',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              <option value="all">すべての効果</option>
              {allEffectsList.map(eff => (
                <option key={eff} value={eff}>{eff}</option>
              ))}
            </select>
          </div>

          {/* Rarity checklist */}
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-sub)', marginBottom: '8px', display: 'block' }}>レアリティ (Rarity)</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '6px' }}>
              {rarities.map(r => {
                const isChecked = selectedRarities.includes(r.name);
                return (
                  <div 
                    key={r.name}
                    className={`custom-checkbox ${isChecked ? 'checked' : ''}`}
                    onClick={() => handleToggleRarity(r.name)}
                  >
                    <span 
                      style={{ 
                        display: 'inline-block', 
                        width: '8px', 
                        height: '8px', 
                        borderRadius: '50%', 
                        background: r.color, 
                        marginRight: '8px' 
                      }}
                    ></span>
                    <span style={{ fontSize: '12px', flex: 1, color: isChecked ? 'white' : 'var(--text-sub)' }}>
                      {r.nameJp} <span style={{ fontSize: '9px', color: 'var(--text-dark)' }}>({r.name})</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </aside>

        {/* Showcase Grid */}
        <section style={{ flex: 1 }}>
          
          <div className="flex-between" style={{ marginBottom: '20px' }}>
            <div style={{ fontSize: '14px', color: 'var(--text-sub)' }}>
              検索結果: <strong style={{ color: 'white' }}>{filteredItems.length}</strong> 件のアイテム
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="glass-panel" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-sub)' }}>
              <HelpCircle size={48} style={{ color: 'var(--text-dark)', marginBottom: '16px' }} />
              <h3 style={{ fontSize: '18px', color: 'white', marginBottom: '8px' }}>該当するアイテムが見つかりません</h3>
              <p style={{ fontSize: '13px' }}>フィルターの設定を変えるか、キーワードを変更してお試しください。</p>
              <button 
                className="btn-primary" 
                onClick={handleResetFilters} 
                style={{ marginTop: '20px', padding: '8px 16px', fontSize: '13px' }}
              >
                フィルターをリセットする
              </button>
            </div>
          ) : (
            <div className="grid-cols-items">
              {filteredItems.map(item => {
                const rConfig = getRarityConfig(item.rarity);
                return (
                  <div 
                    key={item.id} 
                    className="item-card animate-fade-in"
                    style={{ '--card-glow-color': `${rConfig.color}40` }}
                  >
                    
                    {/* Header */}
                    <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)' }}>
                      <div className="flex-between" style={{ marginBottom: '8px' }}>
                        <span 
                          className="badge"
                          style={{ 
                            background: rConfig.bg, 
                            border: `1px solid ${rConfig.color}44`,
                            color: rConfig.color
                          }}
                        >
                          {rConfig.nameJp}
                        </span>
                        
                        <a 
                          href={`https://steamcommunity.com/market/listings/3678970/${encodeURIComponent(item.marketSlug)}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '11px',
                            color: 'var(--accent-cyan)',
                            textDecoration: 'none',
                            fontWeight: '600'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                          onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                        >
                          マーケット価格 <ExternalLink size={11} />
                        </a>
                      </div>
                      
                      <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'white', marginBottom: '2px' }}>
                        {item.nameJp}
                      </h3>
                      <div style={{ fontSize: '12px', color: 'var(--text-dark)' }}>{item.name}</div>
                    </div>

                    {/* Stats List */}
                    <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      
                      {/* Weapon */}
                      <div 
                        style={{ 
                          padding: '10px', 
                          borderRadius: '8px', 
                          background: selectedSlot === 'weapon' ? 'rgba(139, 92, 246, 0.05)' : 'transparent',
                          border: selectedSlot === 'weapon' ? '1px solid rgba(139, 92, 246, 0.2)' : '1px solid transparent'
                        }}
                      >
                        <div style={{ fontSize: '11px', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                          <Sword size={11} /> 武器スロット効果
                        </div>
                        <div style={{ fontSize: '13px', fontWeight: 'bold', color: item.statsJp.weapon !== 'N/A' && item.statsJp.weapon !== '—' ? 'white' : 'var(--text-dark)' }}>
                          {item.statsJp.weapon}
                        </div>
                      </div>

                      {/* Armor */}
                      <div 
                        style={{ 
                          padding: '10px', 
                          borderRadius: '8px', 
                          background: selectedSlot === 'armor' ? 'rgba(139, 92, 246, 0.05)' : 'transparent',
                          border: selectedSlot === 'armor' ? '1px solid rgba(139, 92, 246, 0.2)' : '1px solid transparent'
                        }}
                      >
                        <div style={{ fontSize: '11px', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                          <Shield size={11} /> 防具スロット効果
                        </div>
                        <div style={{ fontSize: '13px', fontWeight: 'bold', color: item.statsJp.armor !== 'N/A' && item.statsJp.armor !== '—' ? 'white' : 'var(--text-dark)' }}>
                          {item.statsJp.armor}
                        </div>
                      </div>

                      {/* Accessory */}
                      <div 
                        style={{ 
                          padding: '10px', 
                          borderRadius: '8px', 
                          background: selectedSlot === 'accessory' ? 'rgba(139, 92, 246, 0.05)' : 'transparent',
                          border: selectedSlot === 'accessory' ? '1px solid rgba(139, 92, 246, 0.2)' : '1px solid transparent'
                        }}
                      >
                        <div style={{ fontSize: '11px', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                          <Gem size={11} /> 装飾品スロット効果
                        </div>
                        <div style={{ fontSize: '13px', fontWeight: 'bold', color: item.statsJp.accessory !== 'N/A' && item.statsJp.accessory !== '—' ? 'white' : 'var(--text-dark)' }}>
                          {item.statsJp.accessory}
                        </div>
                      </div>

                    </div>
                    
                  </div>
                );
              })}
            </div>
          )}

        </section>

      </main>

      {/* Footer Area */}
      <footer style={{ marginTop: '80px', borderTop: '1px solid var(--border-color)', padding: '30px 0', textAlign: 'center' }}>
        <p style={{ fontSize: '13px', color: 'var(--text-dark)', marginBottom: '12px' }}>
          © 2026 TaskBarHero Database Helper. All data gathered from the community and probonk.com.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <a href="https://store.steampowered.com/app/3678970/TBH_Task_Bar_Hero/" target="_blank" rel="noreferrer" style={{ fontSize: '13px', color: 'var(--text-sub)', textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-sub)'}>
            Steam ストアページ
          </a>
          <span style={{ color: 'var(--border-color)' }}>|</span>
          <a href="https://steamcommunity.com/market/search?appid=3678970" target="_blank" rel="noreferrer" style={{ fontSize: '13px', color: 'var(--text-sub)', textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-sub)'}>
            Steam コミュニティマーケット
          </a>
        </div>
      </footer>

    </div>
  );
}

export default App;
