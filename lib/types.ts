// さぼり16診断 タイプ定義
// 4軸: ①引き金 P(計画崩壊)/T(誘惑陥落) ②過ごし方 O(行動派)/I(冬眠派)
//      ③心の声 G(自責)/F(開き直り) ④復帰 R(ご褒美)/L(理屈)
// 出典: Obsidian 20_Projects/Saboriman/20_Concept/さぼり16診断_タイプ設計v1.md

export type Axis1 = "P" | "T";
export type Axis2 = "O" | "I";
export type Axis3 = "G" | "F";
export type Axis4 = "R" | "L";
export type TypeCode = `${Axis1}${Axis2}${Axis3}${Axis4}`;

export interface Prescription {
  matsu: string; // 気力30%向け
  take: string; // 気力10%向け
  ume: string; // 気力0%向け
}

export interface SaboriType {
  code: TypeCode;
  animal: string;
  emoji: string;
  name: string;
  catchphrase: string;
  description: string;
  traits: string[];
  prescription: Prescription;
  buddies: TypeCode[];
  accent: string; // 結果ページのアクセントカラー
}

export const SABORI_TYPES: Record<TypeCode, SaboriType> = {
  PIFL: {
    code: "PIFL",
    animal: "ナマケモノ",
    emoji: "🦥",
    name: "悟りのナマケモノ",
    catchphrase: "動かないのは、戦略です",
    description:
      "計画が崩れた瞬間、争うことをやめて布団と一体化する境地に至った賢者。罪悪感はとうの昔に手放しており、「休むことも仕事のうち」という理屈さえ揃えば、堂々と動かない。実はエネルギー配分の天才で、本当に大事な場面では静かに本気を出す。",
    traits: ["省エネの極み", "罪悪感ゼロの境地", "理屈が通れば動ける"],
    prescription: {
      matsu: "「5分だけやって、続きは明日の自分に引き継ぐ」と宣言してから5分だけ動く",
      take: "明日の最初の一歩を、ノートに一行だけ書いて寝る",
      ume: "今日サボったことで温存できた体力を見積もり、自分を褒める",
    },
    buddies: ["TIFL", "PIFR"],
    accent: "#8ad1a8",
  },
  PIFR: {
    code: "PIFR",
    animal: "コアラ",
    emoji: "🐨",
    name: "無敵のお昼寝コアラ",
    catchphrase: "寝てから考える。たいてい寝て終わる",
    description:
      "予定がひとつ狂うと「いったん寝よう」と即決する睡眠ファースト派。起きたら何とかなっている気がするし、実際たまに何とかなっているから手に負えない。ご褒美のおやつがあれば、奇跡的に木から降りてくる。",
    traits: ["睡眠で全回復", "開き直りの達人", "おやつに弱い"],
    prescription: {
      matsu: "好きな飲み物を用意してから、タスクを1つだけ選んで着手する",
      take: "目覚ましを15分後にかけて「公式なお昼寝」にしてから考える",
      ume: "布団の中で明日のご褒美を決める。決めたらクリア",
    },
    buddies: ["PIFL", "TIFR"],
    accent: "#9db7e8",
  },
  PIGR: {
    code: "PIGR",
    animal: "ハムスター",
    emoji: "🐹",
    name: "布団製造ハムスター",
    catchphrase: "布団の中だけが、現実から安全な巣",
    description:
      "計画が崩れると巣（布団）にこもり、中でずっと「やらなきゃ……」と回し車を漕ぎ続ける働き者のサボリスト。心は疲れているのに罪悪感だけ元気。小さなご褒美をちらつかせると、巣からひょこっと顔を出す。",
    traits: ["罪悪感の回し車", "巣ごもり名人", "小さなご褒美に釣られる"],
    prescription: {
      matsu: "布団から出たらすぐ食べられるおやつを枕元にセットして、3分だけ起きる",
      take: "布団の中でできるタスク（メモ・返信1件）をひとつだけやる",
      ume: "「今日は巣の補強日」と宣言し、罪悪感の回し車を止めたらクリア",
    },
    buddies: ["TIGR", "PIGL"],
    accent: "#f0b27a",
  },
  PIGL: {
    code: "PIGL",
    animal: "フクロウ",
    emoji: "🦉",
    name: "深夜反省会フクロウ",
    catchphrase: "夜になると目が冴える。後悔で",
    description:
      "昼間に崩れた計画を、深夜にひとり反省会で供養するタイプ。「なぜやらなかったのか」の分析力は学者級だが、分析が終わる頃には朝。納得できるロジックと出会えた瞬間、嘘のように動き出す理論派でもある。",
    traits: ["深夜の分析力", "自責のループ", "納得すれば即起動"],
    prescription: {
      matsu: "反省会を5分で切り上げ、結論を「明日の最初の一手」1行に変換する",
      take: "「反省は朝のほうが精度が高い」という事実を受け入れて目を閉じる",
      ume: "今日の自分への評価を「条件を考えれば健闘した」に上方修正したらクリア",
    },
    buddies: ["TIGL", "PIGR"],
    accent: "#b59ce8",
  },
  POGR: {
    code: "POGR",
    animal: "カワウソ",
    emoji: "🦦",
    name: "ご褒美前借りカワウソ",
    catchphrase: "先にアイス食べないと、始まらないので",
    description:
      "計画が狂うとまず外へ出て、ご褒美を「前借り」してから戦おうとする行動派。コンビニまでの道のりで気分は回復するが、帰宅後にレシートと未着手のタスクを見て静かに落ち込む。前借りの利子は罪悪感で支払うスタイル。",
    traits: ["とりあえず外に出る", "ご褒美の前借り常習", "帰り道で我に返る"],
    prescription: {
      matsu: "ご褒美を買いに行く「ついで」に、帰宅後の最初の5分タスクを決めて帰る",
      take: "家の周りを1周だけ歩く。歩けた時点で本日は合格",
      ume: "前借りしたご褒美を「明日の自分への投資」として帳簿上処理する",
    },
    buddies: ["POFR", "TOGR"],
    accent: "#7ac7d8",
  },
  POGL: {
    code: "POGL",
    animal: "ビーバー",
    emoji: "🦫",
    name: "計画こじらせビーバー",
    catchphrase: "計画の立て直しという名のサボり建築",
    description:
      "計画が崩れると、新しい計画を建設し始める建築家。色ペンで美しいスケジュール表を作り上げ、完成した達成感で満足して本体のタスクには手をつけない。「準備が完璧なら失敗しない」という理屈のダムで、現実をせき止めている。",
    traits: ["計画表の芸術家", "準備で力尽きる", "理屈のダム建設"],
    prescription: {
      matsu: "新しい計画表の1行目のタスクだけ、計画表が完成する前に実行する",
      take: "計画の立て直しを「3項目まで」に制限する。3つ書けたら今日は完成",
      ume: "「計画も作業のうち」と認定し、本日の工事を終了する",
    },
    buddies: ["PIGL", "POGR"],
    accent: "#c8a06a",
  },
  POFR: {
    code: "POFR",
    animal: "カピバラ",
    emoji: "🛁",
    name: "温泉リセットカピバラ",
    catchphrase: "いったんお風呂。すべてはそれから",
    description:
      "計画が崩れても焦らない。まず風呂。長風呂から上がる頃には「まあ、明日でよくない？」という温かい結論が湯気とともに立ち上っている。開き直りの湯加減が絶妙で、周囲を癒す存在だが、本人のタスクは静かに湯船に沈んでいる。",
    traits: ["風呂で全リセット", "争わない開き直り", "癒し系サボリスト"],
    prescription: {
      matsu: "湯上がりの「整った状態」で1タスクだけ片付けてから自由になる",
      take: "湯船の中で、明日やることをひとつだけ決める。のぼせる前に",
      ume: "風呂で回復したHPを数値で見積もる。回復した、つまり前進。クリア",
    },
    buddies: ["POGR", "PIFR"],
    accent: "#f2a48c",
  },
  POFL: {
    code: "POFL",
    animal: "タヌキ",
    emoji: "🦝",
    name: "明日から本気タヌキ",
    catchphrase: "今日の自分は化かされた。明日は本物",
    description:
      "計画が崩れた日は「今日はノーカウント」と即断し、散歩や買い出しなど別の活動で一日を上書きする切り替えの達人。「明日から本気を出すための助走だった」という化かし話術は、自分にすら効いてしまうのが玉に瑕。",
    traits: ["今日はノーカン宣言", "別行動への華麗な転身", "明日への絶対の信頼"],
    prescription: {
      matsu: "「明日の本気」の最初の10分でやることを、今日のうちに机に並べておく",
      take: "明日の自分への申し送りメモを1枚書く。引き継ぎ完了でクリア",
      ume: "「助走も走行距離に含まれる」という理論を採用し、本日を承認する",
    },
    buddies: ["TOFL", "POFR"],
    accent: "#d9a05b",
  },
  TOGR: {
    code: "TOGR",
    animal: "イヌ",
    emoji: "🐕",
    name: "散歩から帰れないイヌ",
    catchphrase: "5分のつもりが、気づけば隣町",
    description:
      "「ちょっと休憩」で外に出ると、楽しいものに次々飛びついて帰還不能になる好奇心型。帰り道で「あんなに遊ぶつもりじゃなかった……」としょんぼりするが、おやつを見せられるとすべてを忘れて尻尾を振る。憎めなさは16タイプ随一。",
    traits: ["寄り道の連鎖", "帰宅後にしょんぼり", "おやつで全回復"],
    prescription: {
      matsu: "散歩の終点を「家」ではなく「机」に設定し、帰還したらご褒美を解禁",
      take: "タイマーを15分にセットしてから外に出る。鳴ったら帰路につく",
      ume: "今日拾ってきた楽しかったものを3つ思い出す。経験値を得たのでクリア",
    },
    buddies: ["TOFR", "POGR"],
    accent: "#e8b04b",
  },
  TOGL: {
    code: "TOGL",
    animal: "カラス",
    emoji: "🐦‍⬛",
    name: "キラキラ拾いカラス",
    catchphrase: "気になるものを拾ってたら日が暮れた",
    description:
      "作業中に光る情報（新しいツール、面白い記事、誰かの近況）を見つけると、巣に持ち帰らずにはいられない収集家。集めた知識で賢くなっている自覚はあるが、本来のタスクは未着手。「これも勉強」という理屈の羽で飛び続けている。",
    traits: ["情報収集が止まらない", "タブ100個開きがち", "「これも勉強」理論"],
    prescription: {
      matsu: "拾ったキラキラの中から1つだけ選び、実際にタスクへ応用してみる",
      take: "開いているタブを「あとで読む」に全部送って3つだけ残す",
      ume: "今日拾った一番のキラキラを誰かに（またはメモに）共有したらクリア",
    },
    buddies: ["TIGL", "TOGR"],
    accent: "#9aa5b8",
  },
  TOFR: {
    code: "TOFR",
    animal: "ネコ",
    emoji: "🐈",
    name: "気まぐれサボリスト・ネコ",
    catchphrase: "やる気は来る。今じゃないだけ",
    description:
      "誘惑に負けることに一切の躊躇がなく、サボりながら罪悪感も持たない自由の体現者。気が向いた瞬間の集中力は全タイプ中最強だが、その瞬間は誰にも（本人にも）予測できない。ご褒美で釣れる時と釣れない時があるのも猫らしさ。",
    traits: ["気分がすべて", "罪悪感という概念がない", "ハマった時の集中力は最強"],
    prescription: {
      matsu: "気が向きそうなタスクを3つ並べ、一番「マシ」なやつにだけ前足を出す",
      take: "作業道具を視界に入る場所に置いて、あとは気分の風が吹くのを待つ",
      ume: "「今日は気分が来なかった」と公式記録に残す。観測も立派な仕事",
    },
    buddies: ["TIFR", "TOFL"],
    accent: "#e89bb4",
  },
  TOFL: {
    code: "TOFL",
    animal: "サル",
    emoji: "🐒",
    name: "正当化アクロバット・サル",
    catchphrase: "これは休憩ではなく、戦略的助走",
    description:
      "誘惑に飛びついた0.2秒後には、その行動を正当化する理屈を3つ生成している頭脳派。「ゲームは反射神経のトレーニング」「昼寝は脳の最適化」。その知能をタスクに使えば天下を取れるはずだが、本人は枝から枝へ飛び移るのに忙しい。",
    traits: ["正当化の瞬発力", "屁理屈の体操選手", "頭の回転は速い（方向が違う）"],
    prescription: {
      matsu: "その正当化スピーチを文字に起こし、最後に「とはいえ5分やる」と付け足す",
      take: "「サボりの理由」を3つ書き出す。書けた論理力を讃えてクリア",
      ume: "今日の最高の屁理屈を殿堂入りさせ、明日の自分への戒めとして飾る",
    },
    buddies: ["POFL", "TOFR"],
    accent: "#c98a5e",
  },
  TIGR: {
    code: "TIGR",
    animal: "ペンギン",
    emoji: "🐧",
    name: "ぬくもり依存ペンギン",
    catchphrase: "こたつ（または毛布）から出たら負け",
    description:
      "スマホと毛布という二大誘惑に包まれると、群れの誰よりも動けなくなる温度依存型。「出なきゃ」という焦りは人一倍あるのに、外界が寒すぎる（物理・心理ともに）。温かいご褒美を対岸に置かれると、意を決してよちよち歩き出す。",
    traits: ["毛布と一心同体", "焦りながら動けない", "温かいものに弱い"],
    prescription: {
      matsu: "温かい飲み物を作りに行く。キッチンに立てた時点で第一次遠征成功",
      take: "毛布を着たまま移動できるタスク（机まで毛布ごと）を1つ実行",
      ume: "毛布の中で手だけ出してToDoを1行読む。偵察任務完了、クリア",
    },
    buddies: ["PIGR", "TIFR"],
    accent: "#7fb5d6",
  },
  TIGL: {
    code: "TIGL",
    animal: "モグラ",
    emoji: "🦔",
    name: "自己嫌悪潜行モグラ",
    catchphrase: "落ち込む深さなら誰にも負けない",
    description:
      "誘惑に負けた後の自己分析が深い、深すぎる。地中深く潜って「なぜ自分はこうなのか」を掘り続け、気づけば人生の地質調査になっている。ただしその内省力は本物で、腑に落ちる答えに当たった瞬間、誰よりも確かな一歩で地上に出てくる。",
    traits: ["内省の深掘り名人", "罪悪感の地下住人", "納得した時の推進力は本物"],
    prescription: {
      matsu: "「自分はダメ」を「今日のやり方が合わなかった」に翻訳してから1歩動く",
      take: "落ち込みの内容を紙に書いて、物理的に地上（机の上）に出す",
      ume: "深く潜れた分だけ内省力が育ったと認定。本日の調査を終了する",
    },
    buddies: ["PIGL", "TOGL"],
    accent: "#8d7b9e",
  },
  TIFR: {
    code: "TIFR",
    animal: "パンダ",
    emoji: "🐼",
    name: "ごろ寝プロフェッショナル・パンダ",
    catchphrase: "ごろ寝は仕事。私はプロ",
    description:
      "誘惑に負けてごろごろすることに、もはや職人の風格すら漂うタイプ。罪悪感はなく、「見ているだけで癒されるでしょう？」という存在価値理論を持つ。笹（好物）さえ用意されれば、重い腰を上げる瞬間の迫力は意外とすごい。",
    traits: ["ごろ寝に職人の風格", "存在自体が癒し（自称）", "好物で起動する"],
    prescription: {
      matsu: "好物を机に置き、「食べながらやっていい」特別ルールで1タスク開始",
      take: "ごろ寝のまま音声メモで明日の段取りを30秒しゃべる",
      ume: "本日のごろ寝の質を5段階で自己評価する。プロの仕事に記録は必須",
    },
    buddies: ["PIFR", "TOFR"],
    accent: "#a8b8a0",
  },
  TIFL: {
    code: "TIFL",
    animal: "アザラシ",
    emoji: "🦭",
    name: "省エネ評論家アザラシ",
    catchphrase: "動く意味、ある？（ない）",
    description:
      "「これをやる意味とは？」という問いを携えて、氷の上から世界を眺める哲学者。動かない理由のロジックは緻密で、議論なら負けない。だが本当に納得できる「やる意味」と出会った日のアザラシは、海の中を誰より速く泳ぐ。",
    traits: ["意味を問う哲学者", "議論なら負けない", "納得した日の爆発力"],
    prescription: {
      matsu: "「やる意味」を自分で1つ発明する。発明できたら5分だけ泳ぐ（着手する）",
      take: "「意味はないが、終わると楽」という実利だけで最小タスクを1つ転がす",
      ume: "「やらない意味」を論文化（3行）する。知的活動につきクリア",
    },
    buddies: ["PIFL", "TIGL"],
    accent: "#88a8c8",
  },
};

export interface PoleInfo {
  letter: string;
  en: string; // アルファベットの由来となる英単語
  label: string;
  description: string;
}

export interface AxisInfo {
  axis: 1 | 2 | 3 | 4;
  name: string;
  question: string;
  a: PoleInfo;
  b: PoleInfo;
}

export const AXIS_INFO: AxisInfo[] = [
  {
    axis: 1,
    name: "引き金",
    question: "サボりは、どこから始まる？",
    a: {
      letter: "P",
      en: "Plan",
      label: "計画崩壊型",
      description: "予定がひとつ崩れた瞬間、全部どうでもよくなる",
    },
    b: {
      letter: "T",
      en: "Temptation",
      label: "誘惑陥落型",
      description: "計画は無事。ただ、気づいたら誘惑に触れている",
    },
  },
  {
    axis: 2,
    name: "過ごし方",
    question: "サボっている間、何をしてる？",
    a: {
      letter: "O",
      en: "Outdoor",
      label: "行動派",
      description: "外に出る・掃除を始める。サボりながら、なぜか動いている",
    },
    b: {
      letter: "I",
      en: "Indoor",
      label: "冬眠派",
      description: "布団と一体化し、エネルギー消費を限りなくゼロへ",
    },
  },
  {
    axis: 3,
    name: "心の声",
    question: "サボったあと、心に何が流れる？",
    a: {
      letter: "G",
      en: "Guilt",
      label: "自責型",
      description: "「またやってしまった……」罪悪感がBGMになる",
    },
    b: {
      letter: "F",
      en: "Forgive",
      label: "開き直り型",
      description: "「そういう日もある」と自分を許す。むしろ快調",
    },
  },
  {
    axis: 4,
    name: "復帰",
    question: "どうすれば、また動き出せる？",
    a: {
      letter: "R",
      en: "Reward",
      label: "ご褒美駆動",
      description: "おやつ・お風呂・楽しみの予約。飴で再起動する",
    },
    b: {
      letter: "L",
      en: "Logic",
      label: "理屈駆動",
      description: "「やる意味」に納得した瞬間、嘘のように動き出す",
    },
  },
];

export const ALL_TYPE_CODES = Object.keys(SABORI_TYPES) as TypeCode[];

export function isTypeCode(value: string): value is TypeCode {
  return value in SABORI_TYPES;
}
