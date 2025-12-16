export interface PersonalityType {
    id: string;
    name: string;
    alias: string;
    description: string;
    conditions: {
        extraversion: 'high' | 'low';
        openness: 'high' | 'low';
        agreeableness: 'high' | 'low';
        conscientiousness: 'high' | 'low';
    };
}

export const PERSONALITY_TYPES: PersonalityType[] = [
    {
        id: 'explorer',
        name: '探検家（エクスプローラー）',
        alias: 'ひらめきの旅人',
        description: '自由で社交的、アイデアと人との出会いを楽しむ冒険者',
        conditions: { extraversion: 'high', openness: 'high', agreeableness: 'high', conscientiousness: 'low' }
    },
    {
        id: 'producer',
        name: '創造仕掛人（プロデューサー）',
        alias: '希望を紡ぐ舞台作り',
        description: '人を巻き込み夢を形にする計画派、周囲を動かす力',
        conditions: { extraversion: 'high', openness: 'high', agreeableness: 'high', conscientiousness: 'high' }
    },
    {
        id: 'innovator',
        name: '革新者（イノベーター）',
        alias: '常識を打ち破る挑戦者',
        description: '大胆で柔軟、枠を壊し新しい可能性を切り拓く',
        conditions: { extraversion: 'high', openness: 'high', agreeableness: 'low', conscientiousness: 'low' }
    },
    {
        id: 'architect',
        name: '構想家（アーキテクト）',
        alias: '未来を設計する戦略者',
        description: 'ビジョンを描き計画的に実現へと導くリーダー',
        conditions: { extraversion: 'high', openness: 'high', agreeableness: 'low', conscientiousness: 'high' }
    },
    {
        id: 'harmonizer',
        name: '調和者（ハーモナイザー）',
        alias: '陽気なつなぎ手',
        description: '明るく周囲を和ませる即興型のムードメーカー',
        conditions: { extraversion: 'high', openness: 'low', agreeableness: 'high', conscientiousness: 'low' }
    },
    {
        id: 'coordinator',
        name: '統率支援者（コーディネーター）',
        alias: '信頼を築くまとめ役',
        description: '誠実で面倒見が良く、秩序を保ちながら人を支える',
        conditions: { extraversion: 'high', openness: 'low', agreeableness: 'high', conscientiousness: 'high' }
    },
    {
        id: 'front_runner',
        name: '挑戦先鋒（フロントランナー）',
        alias: '困難に挑む切り込み隊長',
        description: '行動力があり即断即決で突破口を開く実務派',
        conditions: { extraversion: 'high', openness: 'low', agreeableness: 'low', conscientiousness: 'low' }
    },
    {
        id: 'captain',
        name: '司令官（キャプテン）',
        alias: '号令する統率者',
        description: '責任感と決断力で人と組織を導くリーダー',
        conditions: { extraversion: 'high', openness: 'low', agreeableness: 'low', conscientiousness: 'high' }
    },
    {
        id: 'imaginist',
        name: '夢想家（イマジニスト）',
        alias: '心優しき夢織り人',
        description: '想像力豊かで人に寄り添う、内向的なクリエイター',
        conditions: { extraversion: 'low', openness: 'high', agreeableness: 'high', conscientiousness: 'low' }
    },
    {
        id: 'empathist',
        name: '思慮家（エンパシスト）',
        alias: '静かなる理解者',
        description: '洞察力に優れ、人間関係を丁寧に築く計画派',
        conditions: { extraversion: 'low', openness: 'high', agreeableness: 'high', conscientiousness: 'high' }
    },
    {
        id: 'solitarist',
        name: '孤高探究者（ソリタリスト）',
        alias: '真理を追う研究者',
        description: '独自の視点で未知を探る孤高の知識人',
        conditions: { extraversion: 'low', openness: 'high', agreeableness: 'low', conscientiousness: 'low' }
    },
    {
        id: 'strategist',
        name: '戦略家（ストラテジスト）',
        alias: '静かなる盤上の策士',
        description: '長期的視野で計画を練る冷静な思索家',
        conditions: { extraversion: 'low', openness: 'high', agreeableness: 'low', conscientiousness: 'high' }
    },
    {
        id: 'healer',
        name: '癒し手（ヒーラー）',
        alias: '穏やかな後ろ盾',
        description: '控えめで温和、人を支える安心感を与える',
        conditions: { extraversion: 'low', openness: 'low', agreeableness: 'high', conscientiousness: 'low' }
    },
    {
        id: 'guardian',
        name: '守護者（ガーディアン）',
        alias: '誠実な見守り人',
        description: '堅実で責任感が強く、周囲を守り信頼を得る',
        conditions: { extraversion: 'low', openness: 'low', agreeableness: 'high', conscientiousness: 'high' }
    },
    {
        id: 'reformer',
        name: '現実修正者（リフォーマー）',
        alias: '慎重に道を選ぶ実直者',
        description: '問題を冷静に見極め、地道に改善を進める柔軟派',
        conditions: { extraversion: 'low', openness: 'low', agreeableness: 'low', conscientiousness: 'low' }
    },
    {
        id: 'artisan',
        name: '匠（アルチザン）',
        alias: '静かなる作り手',
        description: '着実に成果を積み重ねる堅実な職人気質',
        conditions: { extraversion: 'low', openness: 'low', agreeableness: 'low', conscientiousness: 'high' }
    }
];

export const determinePersonalityType = (averages: Record<string, number>): PersonalityType | null => {
    // Threshold is 3.0
    const isHigh = (val: number) => val >= 3.0;

    const extraversion = isHigh(averages['Extraversion']) ? 'high' : 'low';
    const openness = isHigh(averages['Openness']) ? 'high' : 'low';
    const agreeableness = isHigh(averages['Agreeableness']) ? 'high' : 'low';
    const conscientiousness = isHigh(averages['Conscientiousness']) ? 'high' : 'low';

    return PERSONALITY_TYPES.find(type =>
        type.conditions.extraversion === extraversion &&
        type.conditions.openness === openness &&
        type.conditions.agreeableness === agreeableness &&
        type.conditions.conscientiousness === conscientiousness
    ) || null;
};
