export type LoveCategory =
    | 'Affection'
    | 'RelationshipOrientation'
    | 'Independence'
    | 'PartnerIdeal'
    | 'MarriageView'
    | 'Freedom'
    | 'Trust'
    | 'Sustainability';

export interface QuestionData {
    id: string;
    text: string;
    category: LoveCategory;
    isReverse: boolean;
    order: number;
}

export const LOVE_QUESTIONS: QuestionData[] = [
    // 愛情表現（積極 ↔ 控えめ）
    { id: 'lov_aff_01', text: '好きな人には「好き」と言葉で伝えることが多い', category: 'Affection', isReverse: false, order: 1 },
    { id: 'lov_aff_02', text: '特別な日やプレゼントなど「形」で愛を表現することが多い', category: 'Affection', isReverse: false, order: 2 },

    // 関係志向（安定 ↔ 刺激） -> Scale: High = Stimulation
    { id: 'lov_rel_01', text: '恋愛では安心感や落ち着きを優先したい', category: 'RelationshipOrientation', isReverse: true, order: 3 },
    { id: 'lov_rel_02', text: '新しい体験や刺激を共有できる関係に魅力を感じる', category: 'RelationshipOrientation', isReverse: false, order: 4 },

    // 依存度（自立 ↔ 一体） -> Scale: High = Union (一体) based on User's Q1 Reverse flag
    { id: 'lov_ind_01', text: '恋愛は生活の一部であり、相手がいなくても自分の時間を楽しめる', category: 'Independence', isReverse: true, order: 5 },
    { id: 'lov_ind_02', text: '恋人に悩みや決断を相談することが多い', category: 'Independence', isReverse: false, order: 6 },

    // パートナー観（理想 ↔ 現実）
    { id: 'lov_par_01', text: '理想に近い相手を探すことを大切にしている', category: 'PartnerIdeal', isReverse: false, order: 7 },
    { id: 'lov_par_02', text: '完璧でなくても、価値観が合えば十分だと思う', category: 'PartnerIdeal', isReverse: true, order: 8 },

    // 結婚観（結婚前提 ↔ 恋愛自由）
    { id: 'lov_mar_01', text: '恋愛は結婚を前提に考えるべきだと思う', category: 'MarriageView', isReverse: false, order: 9 },
    { id: 'lov_mar_02', text: '結婚に結びつかなくても恋愛は楽しめると思う', category: 'MarriageView', isReverse: true, order: 10 },

    // 自由観（自由 ↔ 束縛）
    { id: 'lov_fre_01', text: 'お互いにプライベートを尊重できる関係が理想だ', category: 'Freedom', isReverse: false, order: 11 },
    { id: 'lov_fre_02', text: '恋愛ではある程度の束縛も必要だと思う', category: 'Freedom', isReverse: false, order: 12 }, // Note: Assuming this opposes freedom, but usually standard scaling means high score = Category Name content. If Category is "Freedom", then "Restraint" question should be reverse?
    // User said: "自由観（自由 ↔ 束縛）" 2. 恋愛ではある程度の束縛も必要だと思う. 
    // If we call the category "Freedom", then 2 should likely be Reverse. 
    // However, user didn't mark it with star. 
    // Wait, let's look at user's marks. 
    // 依存度 1 is marked Reverse. (Independence) -> "Enjoy time alone" is Reverse? No, "Enjoy time alone" usually means High Independence. If "Independence" is the category, then "Enjoy time alone" should be Forward. 
    // Let's re-read carefully. "依存度（自立 ↔ 一体）". 1. ... ⭐️逆転.
    // If 1 is Reverse, then High Score means "一体" (Dependence)? 
    // Category Name: "Independence". 
    // If 1 (Alone time) is Reverse, that means High Score = Low Alone time = High Dependence.
    // So the category should probably be "Dependence" (一体) if we respect the Reverse flag on "Independent" behavior.
    // OR, the category is "Independence" and the User marked it Reverse meaning "This question measures the opposite end". 
    // Let's assume the Category Name represents the Positive end (5).
    // If User says "1. ... ⭐️逆転", it means Question 1 measures the Opposite of the Category Name?
    // Let's check "Partnership". 2. Perfect not needed... ⭐️逆転.
    // If Category is "Idealism", then "Perfect not needed" is indeed Reverse.
    // Back to Independence. 1. Enjoy alone time... ⭐️逆転.
    // If this is Reverse, the Category is likely "Dependence". 
    // Let's name categories neutrally or based on the User's first term if possible, but the Reverse flag implies the direction.
    // Let's stick to the User's flags purely for calculation. I will name categories based on the user's headers.

    // Love Categories:
    // Affection
    // RelationshipOrientation (Stable vs Stimulating)
    // Independence (Self vs United) -> Q1 (Self) is Reverse. So High Score = United/Dependent. Let's call it "Independence" but respect the flag? 
    // wait. If Q1 (Self) is Reverse, then answering 5 (Very True) gives score 1. 
    // So High Score (5) on the result means "Low Self / High United". 
    // So the category result will represent "United/Dependence".
    // I will use English keys that mostly match the header to avoid confusion, but relies on flags.

    // 信頼観（信頼 ↔ 疑念）
    { id: 'lov_tru_01', text: '恋人を自然に信頼できる方だ', category: 'Trust', isReverse: false, order: 13 },
    { id: 'lov_tru_02', text: '恋人の行動を疑ってしまうことが多い', category: 'Trust', isReverse: true, order: 14 },

    // 持続力（持続 ↔ 飽きやすい）
    { id: 'lov_sus_01', text: '長く続く関係のために努力できる', category: 'Sustainability', isReverse: false, order: 15 },
    { id: 'lov_sus_02', text: '恋愛は熱しやすく冷めやすい方だ', category: 'Sustainability', isReverse: true, order: 16 },
];
