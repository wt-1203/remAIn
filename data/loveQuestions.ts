export type LoveCategory =
    | 'Affection'
    | 'RelationshipOrientation'
    | 'Independence'
    | 'PartnerIdeal'
    | 'MarriageView'
    | 'Freedom'
    | 'Trust'
    | 'Sustainability';

export type LocalizedText = {
    ja: string;
    en: string;
};

export interface QuestionData {
    id: string;
    text: LocalizedText;
    category: LoveCategory;
    isReverse: boolean;
    order: number;
}

export const LOVE_QUESTIONS: QuestionData[] = [
    // 愛情表現（積極 ↔ 控えめ）
    { id: 'lov_aff_01', text: { ja: '好きな人には「好き」と言葉で伝えることが多い', en: 'I often tell the person I like that I love them.' }, category: 'Affection', isReverse: false, order: 1 },
    { id: 'lov_aff_02', text: { ja: '特別な日やプレゼントなど「形」で愛を表現することが多い', en: 'I often express love through tangible means like gifts on special days.' }, category: 'Affection', isReverse: false, order: 2 },

    // 関係志向（安定 ↔ 刺激） -> Scale: High = Stimulation
    { id: 'lov_rel_01', text: { ja: '恋愛では安心感や落ち着きを優先したい', en: 'I prioritize a sense of security and calmness in relationships.' }, category: 'RelationshipOrientation', isReverse: true, order: 3 },
    { id: 'lov_rel_02', text: { ja: '新しい体験や刺激を共有できる関係に魅力を感じる', en: 'I am attracted to relationships where we can share new experiences and excitement.' }, category: 'RelationshipOrientation', isReverse: false, order: 4 },

    // 依存度（自立 ↔ 一体） -> Scale: High = Union (一体) based on User's Q1 Reverse flag
    { id: 'lov_ind_01', text: { ja: '恋愛は生活の一部であり、相手がいなくても自分の時間を楽しめる', en: 'Love is just one part of life; I can enjoy my own time without my partner.' }, category: 'Independence', isReverse: true, order: 5 },
    { id: 'lov_ind_02', text: { ja: '恋人に悩みや決断を相談することが多い', en: 'I often consult my partner about my worries and decisions.' }, category: 'Independence', isReverse: false, order: 6 },

    // パートナー観（理想 ↔ 現実）
    { id: 'lov_par_01', text: { ja: '理想に近い相手を探すことを大切にしている', en: 'It is important to me to find a partner who is close to my ideal.' }, category: 'PartnerIdeal', isReverse: false, order: 7 },
    { id: 'lov_par_02', text: { ja: '完璧でなくても、価値観が合えば十分だと思う', en: 'I think it\'s enough if our values match, even if they aren\'t perfect.' }, category: 'PartnerIdeal', isReverse: true, order: 8 },

    // 結婚観（結婚前提 ↔ 恋愛自由）
    { id: 'lov_mar_01', text: { ja: '恋愛は結婚を前提に考えるべきだと思う', en: 'I believe relationships should be considered with marriage in mind.' }, category: 'MarriageView', isReverse: false, order: 9 },
    { id: 'lov_mar_02', text: { ja: '結婚に結びつかなくても恋愛は楽しめると思う', en: 'I think relationships can be enjoyable even if they don\'t lead to marriage.' }, category: 'MarriageView', isReverse: true, order: 10 },

    // 自由観（自由 ↔ 束縛）
    { id: 'lov_fre_01', text: { ja: 'お互いにプライベートを尊重できる関係が理想だ', en: 'My ideal relationship is one where we can respect each other\'s privacy.' }, category: 'Freedom', isReverse: false, order: 11 },
    { id: 'lov_fre_02', text: { ja: '恋愛ではある程度の束縛も必要だと思う', en: 'I think some level of possessiveness is necessary in a relationship.' }, category: 'Freedom', isReverse: false, order: 12 },

    // 信頼観（信頼 ↔ 疑念）
    { id: 'lov_tru_01', text: { ja: '恋人を自然に信頼できる方だ', en: 'I tend to trust my partner naturally.' }, category: 'Trust', isReverse: false, order: 13 },
    { id: 'lov_tru_02', text: { ja: '恋人の行動を疑ってしまうことが多い', en: 'I often find myself doubting my partner\'s actions.' }, category: 'Trust', isReverse: true, order: 14 },

    // 持続力（持続 ↔ 飽きやすい）
    { id: 'lov_sus_01', text: { ja: '長く続く関係のために努力できる', en: 'I can make an effort to maintain a long-lasting relationship.' }, category: 'Sustainability', isReverse: false, order: 15 },
    { id: 'lov_sus_02', text: { ja: '恋愛は熱しやすく冷めやすい方だ', en: 'I tend to fall in and out of love quickly.' }, category: 'Sustainability', isReverse: true, order: 16 },
];
