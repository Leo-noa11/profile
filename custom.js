// ===== 大会情報 =====
const EVENT = {
  title: "ちゃいカスタム",
  subtitle: "APEX LEGENDS COMMUNITY TOURNAMENT",
  date: "12月5日",
};

// ===== 試合設定（killCap: キルポイント上限。null は上限なし） =====
const MATCHES = [
  { label: "MATCH 1", killCap: 6,    map: "WORLD'S EDGE" },
  { label: "MATCH 2", killCap: 9,    map: "E-DISTRICT" },
  { label: "MATCH 3", killCap: null, map: "STORM POINT" },
  { label: "MATCH 4", killCap: null, map: "E-DISTRICT" },
];

// 順位ポイント（1位から順に。配列にない順位は 0pt）
const PLACEMENT_POINTS = [12, 9, 7, 5, 4, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1];

// ===== 運営陣（icon を省略すると icons/名前.png を使う） =====
const MANAGEMENT = [
  { role: "主催",         name: "ちゃいぴ" },
  { role: "本サイト制作", name: "LEO" },
  { role: "運営",         name: "やまだ" },
  { role: "運営",         name: "羽田空港" },
];

// ===== チーム（番号は並び順で自動付与。★は元の名前に直す） =====
// 名前の中の \n は改行
const TEAMS = [
  { name: "マジキテル連合", members: ["やまだ", "ゆめ", "ある"] },
  { name: "超かまぼこ", members: ["ぺむ", "のあ", "かまぼこ"] },
  { name: "最ドミ撲滅委員会", members: ["kenmelo", "hyou", "なる"] },
  { name: "まけひろいんず", members: ["Superman", "りん", "芥川のぽ"] },
  { name: "ESHS", members: ["よる", "かなべに", "とわ"] },
  { name: "ポテト🍟❣", members: ["mattari", "さなもち", "ゆちゃん"] },
  { name: "ゆうひに咲くはなばな", members: ["tanaka_99", "ぎんれいあ", "いーさん"] },
  { name: "ちーむとまと", members: ["しげる", "4melia", "UMA"] },
  { name: "おにぎりぼーいず", members: ["onigiripan3", "COMETOLUMINOUS", "★名前"] },
  { name: "Noob Lights", members: ["りくお", "ちゃっきー", "まーぼー"] },
  { name: "海におでんつけて食う話", members: ["羽田空港", "しう", "抹茶"] },
  { name: "伝説のドパ一族", members: ["ドパ一族王ゆき", "ドパカピ", "ドパバラ"] },
  { name: "どんぐりどこですか", members: ["れおくさも", "gargar_gar26", "UMIGOHaaN\n_mgmg"] },
  { name: "最海龍", members: ["世界の\nメロ猫", "世界の\n味玉", "世界の\n低温高密度"] },
  { name: "赤髪海賊団", members: ["福岡の\nシャンクス", "兵庫の\nベンベックマン", "広島の\nヤソップ"] },
  { name: "シルバー帯", members: ["udon150YEN", "pdayoo28", "ha_ru0868"] },
  { name: "BLEACHとは?", members: ["ぽむちゃ", "たきお", "べ"] },
  { name: "神グレ委員会", members: ["しん", "やま", "ちゃむ"] },
  { name: "うほごりら", members: ["こんぼい", "ちんばたん", "まお"] },
  { name: "古株ゲー友", members: ["ちゃいぴ", "あめぼす", "キーマウあくあ"] },
];

// ===== 試合結果（大会中はここだけ編集） =====
// キー = チーム番号、値 = [第1試合, 第2試合, 第3試合, 第4試合]（未実施は null）
// 例）1: [{ p: 3, k: 5 }, { p: 1, k: 8 }, null, null],
const RESULTS = {
};

// ===== 共通ヘルパー =====
const circledNumber = (n) => String.fromCodePoint(0x2460 + n - 1); // 1→①, 20→⑳
const teamIconPath = (teamNo, memberNo) => `icons/team${teamNo}-${memberNo}.png`;

function el(tag, className = "", text = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// 画像が無いときは枠だけ表示する
function createIconBox(src, alt) {
  const wrapper = el("div", "icon-wrapper");
  const box = el("div", "icon-box");
  const img = el("img");
  img.src = src;
  img.alt = alt;
  img.onerror = () => img.remove();
  box.appendChild(img);
  wrapper.appendChild(box);
  return wrapper;
}
