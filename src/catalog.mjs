// 人工整理自四款作品的公開頁面；來源紀錄見 docs/作品內容.md。
export const projects = [
  {
    id: 'animal', title: '動物幾隻腳', subtitle: '用身體，說出你的答案',
    url: 'https://951222-1.github.io/AAAnimal/', mobileUrl: 'https://951222-1.github.io/AAAnimal/mobile.html',
    category: '認知動作', players: ['單人', '雙人'], controls: ['鏡頭體感', '按鈕模擬'],
    summary: '動物有幾隻腳？坐下、站起來、舉起手，用動作完成回答，也能和夥伴合作挑戰。',
    description: '把動物腳數與身體動作結合的互動遊戲。從不限時熟悉動作，到計時搶答、簡易算術與雙人合作，選擇適合當下的節奏。',
    modes: ['自在訓練：不限時間，熟悉動作', '簡單挑戰：坐下與站立', '一般挑戰：加入單腳平衡', '困難挑戰：動作搭配簡易算術', '雙人搶快 PK：輪流搶答', '雙人合作：一起湊出指定腳數'],
    steps: ['選擇模式，閱讀動作對應說明。', '看清楚動物或題目，用坐下、站立、單腳或舉手回答。', '跟著題目繼續，也可以使用畫面按鈕模擬動作。'],
    safety: '請在穩固椅子旁遊玩；單腳動作可扶椅背。不適合站立時，改用按鈕模擬。',
    image: './assets/animal.webp', imageAlt: '動物幾隻腳網站實際畫面，包含動物與單人、雙人模式選單',
    theme: 'sage', keywords: '動物 腳數 算術 坐站 平衡 舉手 合作 按鈕',
  },
  {
    id: 'fruit', title: '體感彈弓射水果', subtitle: '雙手一拉，果園開玩',
    url: 'https://951222-1.github.io/fruit/',
    category: '上肢互動', players: ['單人', '雙人'], controls: ['鏡頭體感'],
    summary: '雙手舉高、往下拉弓、蓄力發射。從水果採收到蜂巢閃避，還能雙人合力打怪。',
    description: '以雙手控制彈弓的果園遊戲。單人可選經典打靶、指定水果採收與蜂巢挑戰；雙人模式則同框合作，合力對抗果園巨怪。',
    modes: ['經典彈弓：自由瞄準水果', '水果採收：瞄準當局指定水果', '水果採集困難版：留意會扣分的蜂巢', '雙人打怪合作戰：兩人同框合力攻擊'],
    steps: ['雙手靠近併攏，舉高超過肩膀。', '雙手往下拉過肩膀，左右調整瞄準方向。', '維持拉弓並蓄力 3 秒，讓彈丸自動發射。'],
    safety: '確認雙臂活動範圍沒有障礙，雙人遊玩請留出彼此的空間；以舒適幅度操作，肩臂不適就停止。',
    image: './assets/fruit.webp', imageAlt: '體感彈弓射水果網站實際畫面，顯示單人與雙人遊玩入口',
    theme: 'peach', keywords: '水果 彈弓 射擊 果園 蜂巢 打怪 合作 蓄力',
  },
  {
    id: 'gold', title: '體感淘金尋寶', subtitle: '晃一晃，淘出小驚喜',
    url: 'https://951222-1.github.io/GOLD/',
    category: '手部互動', players: ['單人'], controls: ['鏡頭體感'],
    summary: '把雙手化作淘金盤，舀起河沙、輕柔晃動，看看盤底會出現黃金，還是有趣的小物。',
    description: '以 1849 淘金營地為主題的手部互動作品。可體驗淘金洗泥沙，也可切換麻布袋接沙金；透過鏡頭中的手部動作與場景互動。',
    modes: ['淘金洗泥沙：舀沙、晃動淘洗與收穫', '麻布袋接沙金：移動雙手控制袋口接取沙金'],
    steps: ['選擇淘金洗泥沙或麻布袋接沙金，啟動鏡頭。', '淘洗時雙手捧盤下移舀沙，再於胸前自然左右晃動。', '水變清澈後查看收穫；接沙金模式請依畫面引導操作。'],
    safety: '雙手自然放鬆、輕柔晃動即可；避免快速甩動，手腕或肩膀不舒服時先休息。',
    image: './assets/gold.webp', imageAlt: '1849 體感淘金網站實際畫面，顯示淘金場景與兩種玩法入口',
    theme: 'sand', keywords: '黃金 淘金 金沙 淘洗 麻布袋 手部 放鬆 尋寶',
  },
  {
    id: 'key', title: '森之鎖匠', subtitle: '循著線索，走進翡翠森林',
    fullTitle: '翡翠齒輪心臟：森之鎖匠的試煉',
    url: 'https://951222-1.github.io/key/',
    category: '冒險解謎', players: ['單人'], controls: ['鏡頭體感', '滑鼠操作'],
    summary: '踏入森林迷宮，破解機械鎖、尋找寶箱與關鍵道具，讓故事隨著探索逐步展開。',
    description: '以 SYLVA 全息森林終端呈現的冒險解謎作品。結合森林迷宮、手勢開鎖、機械裝置、道具與故事線索；可選擇鏡頭操作或滑鼠模擬。',
    modes: ['鏡頭手勢：跟隨動作教學探索與開鎖', '滑鼠模擬：不用開鏡頭也能操作', '探索內容：林道試煉、迷宮岔路、寶箱與機械巨門'],
    steps: ['選擇鏡頭或滑鼠操作，完成對應的操作教學。', '依提示探索森林岔路，收集線索與道具。', '破解機械鎖與裝置，逐步開啟新的探索區域。'],
    safety: '手勢操作保持自然，避免長時間維持緊繃姿勢；想休息時可改用滑鼠操作。',
    image: './assets/key.webp', imageAlt: 'SYLVA 森之鎖匠網站實際畫面，呈現森林終端與冒險開場',
    theme: 'forest', keywords: 'SYLVA 翡翠 齒輪 森林 迷宮 鎖 寶箱 故事 滑鼠',
  },
];

export function filterProjects(items, { query = '', player = 'all', category = 'all' } = {}) {
  const needle = query.trim().toLocaleLowerCase('zh-TW');
  return items.filter(p => {
    const text = [p.title, p.fullTitle, p.subtitle, p.summary, p.description, p.category, p.keywords, ...p.controls, ...p.modes].join(' ').toLocaleLowerCase('zh-TW');
    return (player === 'all' || p.players.includes(player))
      && (category === 'all' || p.category === category)
      && (!needle || text.includes(needle));
  });
}
