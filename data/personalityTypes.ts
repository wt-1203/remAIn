export type LocalizedText = {
    ja: string;
    en: string;
};

export interface PersonalityType {
    id: string;
    name: LocalizedText;
    alias: LocalizedText;
    description: LocalizedText;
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
        name: { ja: '探検家（エクスプローラー）', en: 'Explorer' },
        alias: { ja: 'ひらめきの旅人', en: 'The Inspired Traveler' },
        description: { ja: '自由で社交的、アイデアと人との出会いを楽しむ冒険者', en: 'A free-spirited and sociable adventurer who enjoys ideas and meeting people.' },
        conditions: { extraversion: 'high', openness: 'high', agreeableness: 'high', conscientiousness: 'low' }
    },
    {
        id: 'producer',
        name: { ja: '創造仕掛人（プロデューサー）', en: 'Producer' },
        alias: { ja: '希望を紡ぐ舞台作り', en: 'The Weaver of Hope' },
        description: { ja: '人を巻き込み夢を形にする計画派、周囲を動かす力', en: 'A planner who engages others to shape dreams and has the power to move people.' },
        conditions: { extraversion: 'high', openness: 'high', agreeableness: 'high', conscientiousness: 'high' }
    },
    {
        id: 'innovator',
        name: { ja: '革新者（イノベーター）', en: 'Innovator' },
        alias: { ja: '常識を打ち破る挑戦者', en: 'The Common Sense Breaker' },
        description: { ja: '大胆で柔軟、枠を壊し新しい可能性を切り拓く', en: 'Bold and flexible, breaking molds to open up new possibilities.' },
        conditions: { extraversion: 'high', openness: 'high', agreeableness: 'low', conscientiousness: 'low' }
    },
    {
        id: 'architect',
        name: { ja: '構想家（アーキテクト）', en: 'Architect' },
        alias: { ja: '未来を設計する戦略者', en: 'The Strategist of the Future' },
        description: { ja: 'ビジョンを描き計画的に実現へと導くリーダー', en: 'A leader who paints a vision and strategically guides it to reality.' },
        conditions: { extraversion: 'high', openness: 'high', agreeableness: 'low', conscientiousness: 'high' }
    },
    {
        id: 'harmonizer',
        name: { ja: '調和者（ハーモナイザー）', en: 'Harmonizer' },
        alias: { ja: '陽気なつなぎ手', en: 'The Cheerful Connector' },
        description: { ja: '明るく周囲を和ませる即興型のムードメーカー', en: 'An improvisational mood maker who brightens and harmonizes the atmosphere.' },
        conditions: { extraversion: 'high', openness: 'low', agreeableness: 'high', conscientiousness: 'low' }
    },
    {
        id: 'coordinator',
        name: { ja: '統率支援者（コーディネーター）', en: 'Coordinator' },
        alias: { ja: '信頼を築くまとめ役', en: 'The Trust Builder' },
        description: { ja: '誠実で面倒見が良く、秩序を保ちながら人を支える', en: 'Sincere and caring, supporting others while maintaining order.' },
        conditions: { extraversion: 'high', openness: 'low', agreeableness: 'high', conscientiousness: 'high' }
    },
    {
        id: 'front_runner',
        name: { ja: '挑戦先鋒（フロントランナー）', en: 'Front Runner' },
        alias: { ja: '困難に挑む切り込み隊長', en: 'The Trailblazer' },
        description: { ja: '行動力があり即断即決で突破口を開く実務派', en: 'Action-oriented and decisive, a pragmatist who breaks through barriers.' },
        conditions: { extraversion: 'high', openness: 'low', agreeableness: 'low', conscientiousness: 'low' }
    },
    {
        id: 'captain',
        name: { ja: '司令官（キャプテン）', en: 'Captain' },
        alias: { ja: '号令する統率者', en: 'The Commander' },
        description: { ja: '責任感と決断力で人と組織を導くリーダー', en: 'A leader who guides people and organizations with responsibility and decisiveness.' },
        conditions: { extraversion: 'high', openness: 'low', agreeableness: 'low', conscientiousness: 'high' }
    },
    {
        id: 'imaginist',
        name: { ja: '夢想家（イマジニスト）', en: 'Imaginist' },
        alias: { ja: '心優しき夢織り人', en: 'The Gentle Dream Weaver' },
        description: { ja: '想像力豊かで人に寄り添う、内向的なクリエイター', en: 'A highly imaginative and empathetic introverted creator.' },
        conditions: { extraversion: 'low', openness: 'high', agreeableness: 'high', conscientiousness: 'low' }
    },
    {
        id: 'empathist',
        name: { ja: '思慮家（エンパシスト）', en: 'Empathist' },
        alias: { ja: '静かなる理解者', en: 'The Quiet Understander' },
        description: { ja: '洞察力に優れ、人間関係を丁寧に築く計画派', en: 'Insightful and planning-oriented, carefully building human relationships.' },
        conditions: { extraversion: 'low', openness: 'high', agreeableness: 'high', conscientiousness: 'high' }
    },
    {
        id: 'solitarist',
        name: { ja: '孤高探究者（ソリタリスト）', en: 'Solitarist' },
        alias: { ja: '真理を追う研究者', en: 'The Truth Seeker' },
        description: { ja: '独自の視点で未知を探る孤高の知識人', en: 'A solitary intellectual exploring the unknown with a unique perspective.' },
        conditions: { extraversion: 'low', openness: 'high', agreeableness: 'low', conscientiousness: 'low' }
    },
    {
        id: 'strategist',
        name: { ja: '戦略家（ストラテジスト）', en: 'Strategist' },
        alias: { ja: '静かなる盤上の策士', en: 'The Silent Tactician' },
        description: { ja: '長期的視野で計画を練る冷静な思索家', en: 'A calm thinker who formulates plans with a long-term perspective.' },
        conditions: { extraversion: 'low', openness: 'high', agreeableness: 'low', conscientiousness: 'high' }
    },
    {
        id: 'healer',
        name: { ja: '癒し手（ヒーラー）', en: 'Healer' },
        alias: { ja: '穏やかな後ろ盾', en: 'The Gentle Guardian' },
        description: { ja: '控えめで温和、人を支える安心感を与える', en: 'Modest and gentle, providing a reassuring presence that supports others.' },
        conditions: { extraversion: 'low', openness: 'low', agreeableness: 'high', conscientiousness: 'low' }
    },
    {
        id: 'guardian',
        name: { ja: '守護者（ガーディアン）', en: 'Guardian' },
        alias: { ja: '誠実な見守り人', en: 'The Sincere Watcher' },
        description: { ja: '堅実で責任感が強く、周囲を守り信頼を得る', en: 'Steady and responsible, protecting those around them and earning trust.' },
        conditions: { extraversion: 'low', openness: 'low', agreeableness: 'high', conscientiousness: 'high' }
    },
    {
        id: 'reformer',
        name: { ja: '現実修正者（リフォーマー）', en: 'Reformer' },
        alias: { ja: '慎重に道を選ぶ実直者', en: 'The Careful Chooser' },
        description: { ja: '問題を冷静に見極め、地道に改善を進める柔軟派', en: 'Calmly identifying problems and steadily implementing improvements with flexibility.' },
        conditions: { extraversion: 'low', openness: 'low', agreeableness: 'low', conscientiousness: 'low' }
    },
    {
        id: 'artisan',
        name: { ja: '匠（アルチザン）', en: 'Artisan' },
        alias: { ja: '静かなる作り手', en: 'The Quiet Creator' },
        description: { ja: '着実に成果を積み重ねる堅実な職人気質', en: 'A steady craftsman spirit who consistently piles up achievements.' },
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
