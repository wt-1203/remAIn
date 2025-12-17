export type LocalizedText = {
    ja: string;
    en: string;
};

export interface LoveType {
    id: string;
    name: LocalizedText;
    alias: LocalizedText;
    description: LocalizedText;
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
        name: { ja: '情熱的なライオン（情熱理想者）', en: 'Passionate Lion (Passionate Idealist)' },
        alias: { ja: 'エネルギッシュに理想を追う王者', en: 'The King Chasing Ideals with Energy' },
        description: { ja: '愛情・刺激・一体感・理想のすべてを高く求める情熱的なリーダータイプ。', en: 'A passionate leader type who demands high levels of affection, excitement, unity, and ideals.' },
        conditions: { affection: 'high', stimulation: 'high', union: 'high', ideal: 'high' }
    },
    {
        id: 'dog', // 2
        name: { ja: '現実派なイヌ（情熱現実者）', en: 'Realistic Dog (Passionate Realist)' },
        alias: { ja: '明るく元気に今を楽しむ相棒', en: 'The Cheerful Partner Enjoying the Now' },
        description: { ja: '情熱的でパートナーとの一体感を好むが、理想より現実的な楽しさを大切にするタイプ。', en: 'Passionate and loving unity, but values realistic fun over abstract ideals.' },
        conditions: { affection: 'high', stimulation: 'high', union: 'high', ideal: 'low' }
    },
    {
        id: 'tiger', // 3
        name: { ja: '勇敢なトラ（刺激理想者）', en: 'Brave Tiger (Stimulation Idealist)' },
        alias: { ja: '刺激と理想を求め突き進む挑戦者', en: 'The Challenger Seeking Thrills and Ideals' },
        description: { ja: '高い理想と刺激を求め、自立心を持って突き進む勇敢なタイプ。', en: 'A brave type who seeks high ideals and excitement while maintaining independence.' },
        conditions: { affection: 'high', stimulation: 'high', union: 'low', ideal: 'high' }
    },
    {
        id: 'monkey', // 4
        name: { ja: 'お調子者のサル（刺激現実者）', en: 'Playful Monkey (Stimulation Realist)' },
        alias: { ja: '自由と楽しさを優先するムードメーカー', en: 'The Fun-Loving Mood Maker' },
        description: { ja: '自由と刺激を好み、現実を楽しむ明るいムードメーカータイプ。', en: 'Enjoys freedom and excitement, a bright mood maker who loves the reality of the moment.' },
        conditions: { affection: 'high', stimulation: 'high', union: 'low', ideal: 'low' }
    },
    {
        id: 'horse', // 5
        name: { ja: '誠実なウマ（安定理想者）', en: 'Sincere Horse (Stability Idealist)' },
        alias: { ja: '落ち着きの中で理想を大切にする誠実派', en: 'The Sincere Idealist in Calmness' },
        description: { ja: '落ち着いた関係と一体感を求めつつ、誠実に理想を追い求めるタイプ。', en: 'Seeks a calm relationship and unity while sincerely pursuing ideals.' },
        conditions: { affection: 'high', stimulation: 'low', union: 'high', ideal: 'high' }
    },
    {
        id: 'bear', // 6
        name: { ja: '包容力のあるクマ（安定現実者）', en: 'Gentle Bear (Stability Realist)' },
        alias: { ja: '大きな愛で相手を支える安心感の塊', en: 'The Embodiment of Reassuring Love' },
        description: { ja: '安定と一体感を重視し、現実的で温かい愛でパートナーを包み込むタイプ。', en: 'Values stability and unity, wrapping their partner in realistic and warm love.' },
        conditions: { affection: 'high', stimulation: 'low', union: 'high', ideal: 'low' }
    },
    {
        id: 'elephant', // 7
        name: { ja: '冷静なゾウ（安定理想・自立者）', en: 'Calm Elephant (Stability Independent)' },
        alias: { ja: '自立しつつ理想を見失わない理知派', en: 'The Intellectual Independent Idealist' },
        description: { ja: '自立心と落ち着きを持ち、冷静に高い理想を追求する理知的なタイプ。', en: 'Independent and calm, an intellectual type who coolly pursues high ideals.' },
        conditions: { affection: 'high', stimulation: 'low', union: 'low', ideal: 'high' }
    },
    {
        id: 'armadillo', // 8
        name: { ja: '理知的なアルマジロ（安定現実・自立者）', en: 'Smart Armadillo (Stability Independent Realist)' },
        alias: { ja: '現実的な距離感を保つ大人タイプ', en: 'The Mature Realist' },
        description: { ja: '自立した安定関係を好み、現実的な視点で適度な距離感を保つ大人なタイプ。', en: 'Prefers stable, independent relationships and maintains a reasonable distance with a realistic perspective.' },
        conditions: { affection: 'high', stimulation: 'low', union: 'low', ideal: 'low' }
    },
    {
        id: 'wolf', // 9
        name: { ja: '孤高のオオカミ（独立理想者）', en: 'Lone Wolf (Independent Idealist)' },
        alias: { ja: '群れずに理想を追う孤独な求道者', en: 'The Solitary Seeker of Ideals' },
        description: { ja: '愛情表現は控えめだが、自立心と刺激、そして高い理想を孤高に追うタイプ。', en: 'Reserved in affection but pursues independence, excitement, and high ideals in solitude.' },
        conditions: { affection: 'low', stimulation: 'high', union: 'low', ideal: 'high' }
    },
    {
        id: 'fox', // 10
        name: { ja: '賢いキツネ（独立現実者）', en: 'Clever Fox (Independent Realist)' },
        alias: { ja: '現実を読み切るクールな戦略家', en: 'The Cool Strategist' },
        description: { ja: '自立心と現実感覚に優れ、クールに状況を見極める戦略家タイプ。', en: 'Excellent independence and reality sense, a strategist who coolly assesses situations.' },
        conditions: { affection: 'low', stimulation: 'high', union: 'low', ideal: 'low' }
    },
    {
        id: 'mysterious_cat', // 11
        name: { ja: '神秘的なネコ（刺激理想・一体者）', en: 'Mysterious Cat (Stimulation Union Idealist)' },
        alias: { ja: '近づきたいのに読めない魅力の持ち主', en: 'The Enigmatic Charmer' },
        description: { ja: '刺激と一体感を求めるが、愛情表現は控えめでミステリアスな理想家タイプ。', en: 'Seeks excitement and unity but is reserved and mysterious in affection.' },
        conditions: { affection: 'low', stimulation: 'high', union: 'high', ideal: 'high' }
    },
    {
        id: 'dolphin', // 12
        name: { ja: '気まぐれなイルカ（刺激現実・一体者）', en: 'Whimsical Dolphin (Stimulation Union Realist)' },
        alias: { ja: '今この瞬間を楽しむ自由人', en: 'The Freedom Lover Enjoying the Moment' },
        description: { ja: '束縛を嫌いそうに見えて一体感を求め、現実の楽しさを謳歌する自由なタイプ。', en: 'Seems to hate restraint but seeks unity, enjoying the fun of reality freely.' },
        conditions: { affection: 'low', stimulation: 'high', union: 'high', ideal: 'low' }
    },
    {
        id: 'owl', // 13
        name: { ja: '思慮深いフクロウ（控え理想者）', en: 'Thoughtful Owl (Reserved Idealist)' },
        alias: { ja: '静かに理想を抱く知性派', en: 'The Quiet Intellectual Idealist' },
        description: { ja: '静かで落ち着いているが、自立心と高い理想を秘めた知性派タイプ。', en: 'Quiet and calm, but holding independence and high ideals inside.' },
        conditions: { affection: 'low', stimulation: 'low', union: 'low', ideal: 'high' }
    },
    {
        id: 'turtle', // 14
        name: { ja: '堅実なカメ（控え現実者）', en: 'Steady Turtle (Reserved Realist)' },
        alias: { ja: 'ゆっくり確実に関係を築く堅実派', en: 'The Steady Relationship Builder' },
        description: { ja: '変化よりも安定と自立を好み、時間をかけて現実的な信頼を築くタイプ。', en: 'Prefers stability and independence over change, building realistic trust over time.' },
        conditions: { affection: 'low', stimulation: 'low', union: 'low', ideal: 'low' }
    },
    {
        id: 'gentle_deer', // 15
        name: { ja: '穏やかなシカ（静穏理想者）', en: 'Gentle Deer (Calm Idealist)' },
        alias: { ja: '静かに寄り添い理想を大切にする癒し手', en: 'The Gentle Healer' },
        description: { ja: '愛情表現は控えめだが、パートナーに寄り添い（一体感）、理想を大切にする癒し手タイプ。', en: 'Reserved in affection but stays close to their partner (unity) and cherishes ideals.' },
        conditions: { affection: 'low', stimulation: 'low', union: 'high', ideal: 'high' }
    },
    {
        id: 'panda', // 16
        name: { ja: '癒し系パンダ（静穏現実者）', en: 'Soothing Panda (Calm Realist)' },
        alias: { ja: '落ち着いた安心感で支える存在', en: 'The Provider of Calm Comfort' },
        description: { ja: '穏やかで安定しており、現実的な安心感で相手を包み込むタイプ。', en: 'Gentle and stable, wrapping the partner in a realistic sense of security.' },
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
