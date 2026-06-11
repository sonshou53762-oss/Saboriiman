// さぼり16診断 設問定義（12問・各軸3問・2択）
// 出典: Obsidian 20_Projects/Saboriman/20_Concept/さぼり16診断_タイプ設計v1.md

export interface Question {
  id: number;
  axis: 1 | 2 | 3 | 4;
  text: string;
  optionA: { label: string; pole: string };
  optionB: { label: string; pole: string };
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    axis: 1,
    text: "サボりが始まる瞬間は？",
    optionA: { label: "予定がひとつ崩れた時。「もう全部ダメだ」", pole: "P" },
    optionB: { label: "面白そうなものが目に入った時。気づいたら触ってる", pole: "T" },
  },
  {
    id: 2,
    axis: 1,
    text: "計画通りに進まない日。あなたは？",
    optionA: { label: "「今日はノーカウント」として全部やめる", pole: "P" },
    optionB: { label: "計画は無事。ただスマホを開いただけ……", pole: "T" },
  },
  {
    id: 3,
    axis: 1,
    text: "あなたの敵はどっち？",
    optionA: { label: "完璧主義の自分", pole: "P" },
    optionB: { label: "おすすめ動画のアルゴリズム", pole: "T" },
  },
  {
    id: 4,
    axis: 2,
    text: "サボると決めた。次の瞬間どこにいる？",
    optionA: { label: "外。とりあえずコンビニ", pole: "O" },
    optionB: { label: "布団。むしろ布団", pole: "I" },
  },
  {
    id: 5,
    axis: 2,
    text: "現実逃避の定番は？",
    optionA: { label: "掃除や買い物など「別の何か」を始める", pole: "O" },
    optionB: { label: "横になって天井を見つめる", pole: "I" },
  },
  {
    id: 6,
    axis: 2,
    text: "サボった日の歩数は？",
    optionA: { label: "なぜか普段より多い", pole: "O" },
    optionB: { label: "3桁いけば上出来", pole: "I" },
  },
  {
    id: 7,
    axis: 3,
    text: "サボった夜、心に浮かぶのは？",
    optionA: { label: "「またやってしまった……」", pole: "G" },
    optionB: { label: "「まあ、そういう日もある」", pole: "F" },
  },
  {
    id: 8,
    axis: 3,
    text: "サボった翌朝の気分は？",
    optionA: { label: "罪悪感の二日酔い", pole: "G" },
    optionB: { label: "完全リセット。むしろ快調", pole: "F" },
  },
  {
    id: 9,
    axis: 3,
    text: "サボりが人にバレた時は？",
    optionA: { label: "全力で謝りたくなる", pole: "G" },
    optionB: { label: "全力で言い訳が湧いてくる", pole: "F" },
  },
  {
    id: 10,
    axis: 4,
    text: "重い腰が上がるのは？",
    optionA: { label: "ご褒美を用意した時", pole: "R" },
    optionB: { label: "やる意味に納得できた時", pole: "L" },
  },
  {
    id: 11,
    axis: 4,
    text: "「あと5分だけ」を終わらせられるのは？",
    optionA: { label: "「終わったらおやつ」という約束", pole: "R" },
    optionB: { label: "「5分後の自分はもっと嫌がる」という事実", pole: "L" },
  },
  {
    id: 12,
    axis: 4,
    text: "自分を動かす上司にするなら？",
    optionA: { label: "飴をくれる上司", pole: "R" },
    optionB: { label: "理屈が通っている上司", pole: "L" },
  },
];

/** 回答（インデックス順の pole 配列）からタイプコードを算出する。各軸3問の多数決。 */
export function computeType(answers: string[]): string {
  const majority = (axis: 1 | 2 | 3 | 4, win: string, lose: string) => {
    const poles = QUESTIONS.filter((q) => q.axis === axis).map(
      (q) => answers[q.id - 1],
    );
    return poles.filter((p) => p === win).length >= 2 ? win : lose;
  };
  return (
    majority(1, "P", "T") +
    majority(2, "O", "I") +
    majority(3, "G", "F") +
    majority(4, "R", "L")
  );
}
