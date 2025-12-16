export interface LoveType {
    id: string;
    name: string;
    alias: string;
    description: string;
    conditions: {
        affection: 'high' | 'low';
        stimulation: 'high' | 'low'; // High=Stimulation, Low=Stability
        union: 'high' | 'low';       // High=Union, Low=Independence
        ideal: 'high' | 'low';       // High=Ideal, Low=Realistic
    };
}

export const LOVE_TYPES: LoveType[] = [
    {
        id: 'lion', // 1
        name: '情熱的なライオン（情熱理想者）',
        alias: 'エネルギッシュに理想を追う王者',
        description: '愛情・刺激・一体感・理想のすべてを高く求める情熱的なリーダータイプ。',
        conditions: { affection: 'high', stimulation: 'high', union: 'high', ideal: 'high' }
    },
    {
        id: 'dog', // 2
        name: '現実派なイヌ（情熱現実者）',
        alias: '明るく元気に今を楽しむ相棒',
        description: '情熱的でパートナーとの一体感を好むが、理想より現実的な楽しさを大切にするタイプ。',
        conditions: { affection: 'high', stimulation: 'high', union: 'high', ideal: 'low' }
    },
    {
        id: 'tiger', // 3
        name: '勇敢なトラ（刺激理想者）',
        alias: '刺激と理想を求め突き進む挑戦者',
        description: '高い理想と刺激を求め、自立心を持って突き進む勇敢なタイプ。',
        conditions: { affection: 'high', stimulation: 'high', union: 'low', ideal: 'high' }
    },
    {
        id: 'monkey', // 4
        name: 'お調子者のサル（刺激現実者）',
        alias: '自由と楽しさを優先するムードメーカー',
        description: '自由と刺激を好み、現実を楽しむ明るいムードメーカータイプ。',
        conditions: { affection: 'high', stimulation: 'high', union: 'low', ideal: 'low' }
    },
    {
        id: 'horse', // 5
        name: '誠実なウマ（安定理想者）',
        alias: '落ち着きの中で理想を大切にする誠実派',
        description: '落ち着いた関係と一体感を求めつつ、誠実に理想を追い求めるタイプ。',
        conditions: { affection: 'high', stimulation: 'low', union: 'high', ideal: 'high' }
    },
    {
        id: 'bear', // 6
        name: '包容力のあるクマ（安定現実者）',
        alias: '大きな愛で相手を支える安心感の塊',
        description: '安定と一体感を重視し、現実的で温かい愛でパートナーを包み込むタイプ。',
        conditions: { affection: 'high', stimulation: 'low', union: 'high', ideal: 'low' }
    },
    {
        id: 'elephant', // 7
        name: '冷静なゾウ（安定理想・自立者）',
        alias: '自立しつつ理想を見失わない理知派',
        description: '自立心と落ち着きを持ち、冷静に高い理想を追求する理知的なタイプ。',
        conditions: { affection: 'high', stimulation: 'low', union: 'low', ideal: 'high' }
    },
    {
        id: 'armadillo', // 8
        name: '理知的なアルマジロ（安定現実・自立者）',
        alias: '現実的な距離感を保つ大人タイプ',
        description: '自立した安定関係を好み、現実的な視点で適度な距離感を保つ大人なタイプ。',
        conditions: { affection: 'high', stimulation: 'low', union: 'low', ideal: 'low' }
    },
    {
        id: 'wolf', // 9
        name: '孤高のオオカミ（独立理想者）',
        alias: '群れずに理想を追う孤独な求道者',
        description: '愛情表現は控えめだが、自立心と刺激、そして高い理想を孤高に追うタイプ。',
        conditions: { affection: 'low', stimulation: 'high', union: 'low', ideal: 'high' }
    },
    {
        id: 'fox', // 10
        name: '賢いキツネ（独立現実者）',
        alias: '現実を読み切るクールな戦略家',
        description: '自立心と現実感覚に優れ、クールに状況を見極める戦略家タイプ。',
        conditions: { affection: 'low', stimulation: 'high', union: 'low', ideal: 'low' }
    },
    {
        id: 'mysterious_cat', // 11
        name: '神秘的なネコ（刺激理想・一体者）',
        alias: '近づきたいのに読めない魅力の持ち主',
        description: '刺激と一体感を求めるが、愛情表現は控えめでミステリアスな理想家タイプ。',
        conditions: { affection: 'low', stimulation: 'high', union: 'high', ideal: 'high' }
    },
    {
        id: 'dolphin', // 12
        name: '気まぐれなイルカ（刺激現実・一体者）',
        alias: '今この瞬間を楽しむ自由人',
        description: '束縛を嫌いそうに見えて一体感を求め、現実の楽しさを謳歌する自由なタイプ。',
        conditions: { affection: 'low', stimulation: 'high', union: 'high', ideal: 'low' }
    },
    {
        id: 'owl', // 13
        name: '思慮深いフクロウ（控え理想者）',
        alias: '静かに理想を抱く知性派',
        description: '静かで落ち着いているが、自立心と高い理想を秘めた知性派タイプ。',
        conditions: { affection: 'low', stimulation: 'low', union: 'low', ideal: 'high' }
    },
    {
        id: 'turtle', // 14
        name: '堅実なカメ（控え現実者）',
        alias: 'ゆっくり確実に関係を築く堅実派',
        description: '変化よりも安定と自立を好み、時間をかけて現実的な信頼を築くタイプ。',
        conditions: { affection: 'low', stimulation: 'low', union: 'low', ideal: 'low' }
    },
    {
        id: 'gentle_deer', // 15
        name: '穏やかなシカ（静穏理想者）',
        alias: '静かに寄り添い理想を大切にする癒し手',
        description: '愛情表現は控えめだが、パートナーに寄り添い（一体感）、理想を大切にする癒し手タイプ。',
        conditions: { affection: 'low', stimulation: 'low', union: 'high', ideal: 'high' }
    },
    {
        id: 'panda', // 16
        name: '癒し系パンダ（静穏現実者）',
        alias: '落ち着いた安心感で支える存在',
        description: '穏やかで安定しており、現実的な安心感で相手を包み込むタイプ。',
        conditions: { affection: 'low', stimulation: 'low', union: 'high', ideal: 'low' }
    }
];

export const determineLoveType = (averages: Record<string, number>): LoveType | null => {
    const isHigh = (val: number) => val >= 3.0;

    // Mapping based on User Logic:
    // Factor 1: Affection (High=High)
    const affection = isHigh(averages['Affection']) ? 'high' : 'low';

    // Factor 2: RelationshipOrientation (Stimulation vs Stability)
    // High = Stimulation, Low = Stability
    const stimulation = isHigh(averages['RelationshipOrientation']) ? 'high' : 'low';

    // Factor 3: Independence (Union vs Independence)
    // High = Union, Low = Independence
    const union = isHigh(averages['Independence']) ? 'high' : 'low';

    // Factor 4: PartnerIdeal (Ideal vs Real)
    // High = Ideal, Low = Realistic
    const ideal = isHigh(averages['PartnerIdeal']) ? 'high' : 'low';

    return LOVE_TYPES.find(type =>
        type.conditions.affection === affection &&
        type.conditions.stimulation === stimulation &&
        type.conditions.union === union &&
        type.conditions.ideal === ideal
    ) || null;
};
