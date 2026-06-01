export type Camp = {
  id: string;
  name: string;
  en: string;
  location: string;
  area: string;
  price: number;
  note: string;
  description: string;
  image: string;
  gallery: string[];
  tags: string[];
  silence: number;
  immersion: number;
  access: string;
  capacity: string;
  checkin: string;
  season: string;
  features: string[];
  pin: { left: string; top: string };
};

export const camps: Camp[] = [
  {
    id: "mizukagami",
    name: "水鏡の森",
    en: "MIZUKAGAMI FOREST",
    location: "長野県・白樺湖",
    area: "長野",
    price: 12800,
    note: "湖面に近い、3組限定の林間サイト",
    description:
      "湖の呼吸が聞こえるほど近く、白樺と針葉樹に守られた小さな野営地。日没後は照明を最小限に絞り、焚き火と星明かりだけで過ごす時間を大切にしています。",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1100&q=86",
    ],
    tags: ["直火可", "星空観測", "ソロ専用"],
    silence: 96,
    immersion: 94,
    access: "中央道 諏訪ICから車で約45分",
    capacity: "林間サイト 3区画",
    checkin: "13:00 - 17:00",
    season: "4月下旬 - 11月中旬",
    features: ["薪一束付き", "湖畔徒歩1分", "飲用水あり", "車横付け不可"],
    pin: { left: "44%", top: "34%" },
  },
  {
    id: "yohaku",
    name: "余白の稜線",
    en: "YOHAKU RIDGE",
    location: "山梨県・北杜",
    area: "山梨",
    price: 9600,
    note: "八ヶ岳を望む、静かな尾根のソロ区画",
    description:
      "雑木林を抜けた先にある、風の通り道。八ヶ岳の輪郭を眺めながら、持ち込んだ道具と自分の手だけで整えるソロ専用サイトです。",
    image:
      "https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=1400&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1100&q=86",
    ],
    tags: ["ソロ専用", "電波オフ", "野営感重視"],
    silence: 92,
    immersion: 89,
    access: "中央道 長坂ICから車で約30分",
    capacity: "尾根サイト 5区画",
    checkin: "12:00 - 16:00",
    season: "通年営業",
    features: ["ソロ専用", "電波微弱", "薪販売あり", "簡易水場"],
    pin: { left: "67%", top: "53%" },
  },
  {
    id: "shinsui",
    name: "深翠の渓",
    en: "SHINSUI VALLEY",
    location: "群馬県・みなかみ",
    area: "群馬",
    price: 14200,
    note: "沢音と薪サウナに浸る、深い森の拠点",
    description:
      "沢沿いの深い緑に溶け込む、静養のための拠点。貸切の薪サウナと冷たい伏流水で体を整え、夜は火の前で長く過ごせます。",
    image:
      "https://images.unsplash.com/photo-1443632864897-14973fa006cf?auto=format&fit=crop&w=1400&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1443632864897-14973fa006cf?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1100&q=86",
    ],
    tags: ["サウナ併設", "直火可", "沢沿い"],
    silence: 88,
    immersion: 97,
    access: "関越道 水上ICから車で約35分",
    capacity: "渓流サイト 4区画",
    checkin: "13:00 - 17:00",
    season: "5月 - 10月",
    features: ["薪サウナ予約制", "沢水利用可", "直火スペース", "温泉まで車で15分"],
    pin: { left: "55%", top: "70%" },
  },
  {
    id: "tsukishiro",
    name: "月白の野営地",
    en: "TSUKISHIRO FIELD",
    location: "静岡県・朝霧高原",
    area: "静岡",
    price: 8400,
    note: "月明かりの下で過ごす、草原の小さな区画",
    description:
      "遮るものの少ない高原で、空の広さを味わう場所。区画間を十分に離し、月と星を眺める夜の静けさを守っています。",
    image:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1400&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1100&q=86",
    ],
    tags: ["星空観測", "ソロ専用", "富士山"],
    silence: 90,
    immersion: 86,
    access: "新東名 新富士ICから車で約45分",
    capacity: "草原サイト 6区画",
    checkin: "12:00 - 17:00",
    season: "通年営業",
    features: ["富士山眺望", "車横付け可", "飲用水あり", "薪販売あり"],
    pin: { left: "31%", top: "59%" },
  },
  {
    id: "kurohime",
    name: "黒姫の余韻",
    en: "KUROHIME AFTERGLOW",
    location: "長野県・黒姫高原",
    area: "長野",
    price: 11000,
    note: "霧と静かな林道に包まれる、高原の隠れ場",
    description:
      "黒姫山の麓、朝霧がゆっくりとほどける場所。木立に囲まれた区画は互いに視線が交わりにくく、静かな朝を長く楽しめます。",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1100&q=86",
    ],
    tags: ["電波オフ", "野営感重視", "ソロ専用"],
    silence: 98,
    immersion: 91,
    access: "上信越道 信濃町ICから車で約20分",
    capacity: "林間サイト 4区画",
    checkin: "13:00 - 16:00",
    season: "5月 - 11月",
    features: ["電波圏外", "焚き火台必須", "湧水あり", "車横付け不可"],
    pin: { left: "72%", top: "28%" },
  },
  {
    id: "okusawa",
    name: "奥沢の灯",
    en: "OKUSAWA EMBER",
    location: "埼玉県・秩父",
    area: "埼玉",
    price: 7800,
    note: "都心から近く、沢と火に向き合える小さな森",
    description:
      "仕事を終えてからでも向かえる距離にありながら、夜は沢音だけが残る森。初めてのソロキャンプにも扱いやすい設備を揃えています。",
    image:
      "https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=1400&q=88",
    gallery: [
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?auto=format&fit=crop&w=1100&q=86",
      "https://images.unsplash.com/photo-1533873984035-25970ab07461?auto=format&fit=crop&w=1100&q=86",
    ],
    tags: ["直火可", "沢沿い", "初心者向け"],
    silence: 84,
    immersion: 82,
    access: "関越道 花園ICから車で約50分",
    capacity: "沢沿いサイト 5区画",
    checkin: "13:00 - 18:00",
    season: "3月 - 12月",
    features: ["レンタルあり", "直火スペース", "温水洗い場", "薪販売あり"],
    pin: { left: "24%", top: "76%" },
  },
];

export type JournalArticle = {
  slug: string;
  title: string;
  en: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  readTime: string;
  body: string[];
};

export const journalArticles: JournalArticle[] = [
  {
    slug: "quiet-gear",
    title: "静かな道具を選ぶ。",
    en: "TOOLS FOR STILLNESS",
    category: "GEAR",
    date: "2026.05.18",
    excerpt: "持ち込むものを減らすほど、ひとつの道具に求める理由は深くなる。",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=88",
    readTime: "6 MIN READ",
    body: [
      "ソロキャンプの道具選びは、便利さを足すことではありません。自分が本当に必要とする時間を見極め、そのための道具だけを残す作業です。",
      "火を眺める夜なら、焦点は焚き火の周りに集まります。椅子、灯り、湯を沸かすための小さなケトル。役割が明確な道具は、野営地での動作まで静かに整えてくれます。",
      "NAGIでは、長く修理しながら使えるもの、収納時の佇まいまで美しいものを選びます。道具の少なさは、不足ではなく余白です。",
    ],
  },
  {
    slug: "fire-etiquette",
    title: "直火の夜に、守ること。",
    en: "ETIQUETTE OF EMBERS",
    category: "FIELD NOTE",
    date: "2026.05.02",
    excerpt: "炎を楽しむ自由は、痕跡を残さない配慮と共にある。",
    image:
      "https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=1200&q=88",
    readTime: "4 MIN READ",
    body: [
      "直火が許される場所は、少なくなっています。だからこそ、一度の火の扱いが次の利用者の時間を左右します。",
      "指定された場所を守り、落ち葉を避け、風を読む。燃え残りを細かく確認し、灰まで持ち帰る。小さな手間の積み重ねが、森の静けさを守ります。",
      "火を消した後の地面が、訪れた時と同じように見えること。それがNAGIの考える、炎との付き合い方です。",
    ],
  },
  {
    slug: "offline-weekend",
    title: "電波を置いていく週末。",
    en: "A WEEKEND OFFLINE",
    category: "JOURNAL",
    date: "2026.04.21",
    excerpt: "届かないことを、不便ではなく豊かさとして選んでみる。",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=88",
    readTime: "5 MIN READ",
    body: [
      "圏外の表示を見た時、最初は少しだけ落ち着かなくなります。けれど、通知を待つ必要がないと気づけば、森の音が近くなります。",
      "出発前に天候、地図、緊急時の連絡先を確認する。家族には滞在場所と帰宅予定を伝える。その準備を済ませたうえで、画面から離れる時間をつくります。",
      "空白の時間は、すぐに埋めなくても構いません。湯が沸くまで待ち、日が落ちるのを眺める。それだけで十分です。",
    ],
  },
];

export const navLinks = [
  { href: "/places", label: "場所を探す", en: "PLACES" },
  { href: "/journal", label: "道具と余白", en: "JOURNAL" },
  { href: "/guide", label: "はじめての方へ", en: "GUIDE" },
  { href: "/about", label: "NAGI について", en: "ABOUT" },
];

export const filterOptions = [
  { id: "fire", label: "直火可", description: "炎を眺める夜を選ぶ" },
  { id: "solo", label: "ソロ専用", description: "ひとりの時間だけがある" },
  { id: "sauna", label: "サウナ併設", description: "森の中で深くととのう" },
  { id: "offline", label: "電波オフ", description: "通知を持ち込まない" },
  { id: "stars", label: "星空観測", description: "空が暗い場所へ向かう" },
  { id: "wild", label: "野営感重視", description: "手つかずの自然を選ぶ" },
];

export const filterTagById: Record<string, string> = {
  fire: "直火可",
  solo: "ソロ専用",
  sauna: "サウナ併設",
  offline: "電波オフ",
  stars: "星空観測",
  wild: "野営感重視",
};

export function formatPrice(price: number) {
  return `¥${price.toLocaleString("ja-JP")}`;
}

