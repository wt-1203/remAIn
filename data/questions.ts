export type Category = 'Extraversion' | 'Agreeableness' | 'Conscientiousness' | 'Neuroticism' | 'Openness';

export interface QuestionData {
    id: string;
    text: string;
    category: Category;
    isReverse: boolean;
    order: number;
}

export const QUESTIONS: QuestionData[] = [
    // Extraversion
    { id: 'ext_01', text: '人と一緒にいると元気が出る', category: 'Extraversion', isReverse: false, order: 1 },
    { id: 'ext_02', text: '初対面の人と話すのが苦にならない', category: 'Extraversion', isReverse: false, order: 2 },
    { id: 'ext_03', text: '話し手になることが多い', category: 'Extraversion', isReverse: false, order: 3 },
    { id: 'ext_04', text: '人前で注目されても平気だ', category: 'Extraversion', isReverse: false, order: 4 },
    { id: 'ext_05', text: '活発でエネルギッシュだと思う', category: 'Extraversion', isReverse: false, order: 5 },
    { id: 'ext_06', text: 'よく笑ったり冗談を言ったりする', category: 'Extraversion', isReverse: false, order: 6 },
    { id: 'ext_07', text: '賑やかな場所が好きだ', category: 'Extraversion', isReverse: false, order: 7 },
    { id: 'ext_08', text: '社交的だとよく言われる', category: 'Extraversion', isReverse: false, order: 8 },
    { id: 'ext_09', text: '静かで控えめな方だ', category: 'Extraversion', isReverse: true, order: 9 },

    // Agreeableness
    { id: 'agr_01', text: '人を助けることに喜びを感じる', category: 'Agreeableness', isReverse: false, order: 10 },
    { id: 'agr_02', text: '他人の気持ちに共感しやすい', category: 'Agreeableness', isReverse: false, order: 11 },
    { id: 'agr_03', text: '争いごとはできるだけ避けたい', category: 'Agreeableness', isReverse: false, order: 12 },
    { id: 'agr_04', text: '人を信じやすい方だ', category: 'Agreeableness', isReverse: false, order: 13 },
    { id: 'agr_05', text: '周囲の人に親切だとよく言われる', category: 'Agreeableness', isReverse: false, order: 14 },
    { id: 'agr_06', text: '他人の欠点を批判しがちだ', category: 'Agreeableness', isReverse: true, order: 15 },
    { id: 'agr_07', text: '人に対して思いやりを持って接する', category: 'Agreeableness', isReverse: false, order: 16 },
    { id: 'agr_08', text: '強く自己主張するより協調を優先する', category: 'Agreeableness', isReverse: false, order: 17 },
    { id: 'agr_09', text: '冷たい人だと思われることがある', category: 'Agreeableness', isReverse: true, order: 18 },

    // Conscientiousness
    { id: 'con_01', text: '計画を立てて物事を進める', category: 'Conscientiousness', isReverse: false, order: 19 },
    { id: 'con_02', text: '締め切りや約束は必ず守る', category: 'Conscientiousness', isReverse: false, order: 20 },
    { id: 'con_03', text: '整理整頓を心がけている', category: 'Conscientiousness', isReverse: false, order: 21 },
    { id: 'con_04', text: '小さなことにも注意を払う', category: 'Conscientiousness', isReverse: false, order: 22 },
    { id: 'con_05', text: '長期的な目標を意識して行動する', category: 'Conscientiousness', isReverse: false, order: 23 },
    { id: 'con_06', text: '物事を先延ばしにしがちだ', category: 'Conscientiousness', isReverse: true, order: 24 },
    { id: 'con_07', text: '自分に厳しく規律正しい方だ', category: 'Conscientiousness', isReverse: false, order: 25 },
    { id: 'con_08', text: '仕事を途中で投げ出すことはほとんどない', category: 'Conscientiousness', isReverse: false, order: 26 },
    { id: 'con_09', text: '無計画に動くことが多い', category: 'Conscientiousness', isReverse: true, order: 27 },

    // Neuroticism
    { id: 'neu_01', text: 'ちょっとしたことで不安になりやすい', category: 'Neuroticism', isReverse: false, order: 28 },
    { id: 'neu_02', text: '気分の浮き沈みが激しい', category: 'Neuroticism', isReverse: false, order: 29 },
    { id: 'neu_03', text: 'ストレスでイライラすることが多い', category: 'Neuroticism', isReverse: false, order: 30 },
    { id: 'neu_04', text: '将来のことを心配しすぎる', category: 'Neuroticism', isReverse: false, order: 31 },
    { id: 'neu_05', text: '些細なことで落ち込む', category: 'Neuroticism', isReverse: false, order: 32 },
    { id: 'neu_06', text: '緊張しやすい方だ', category: 'Neuroticism', isReverse: false, order: 33 },
    { id: 'neu_07', text: '感情をコントロールしにくいと感じる', category: 'Neuroticism', isReverse: false, order: 34 },
    { id: 'neu_08', text: 'プレッシャーの中でも冷静でいられる', category: 'Neuroticism', isReverse: true, order: 35 },
    { id: 'neu_09', text: '普段から心配事が少ない', category: 'Neuroticism', isReverse: true, order: 36 },

    // Openness
    { id: 'opn_01', text: '新しいアイデアを考えるのが好きだ', category: 'Openness', isReverse: false, order: 37 },
    { id: 'opn_02', text: '芸術や音楽に強い関心を持っている', category: 'Openness', isReverse: false, order: 38 },
    { id: 'opn_03', text: '想像力が豊かだと言われる', category: 'Openness', isReverse: false, order: 39 },
    { id: 'opn_04', text: '新しい経験や体験を求める', category: 'Openness', isReverse: false, order: 40 },
    { id: 'opn_05', text: '伝統的なやり方に縛られるのは嫌いだ', category: 'Openness', isReverse: false, order: 41 },
    { id: 'opn_06', text: '哲学的・抽象的なことを考えるのが好きだ', category: 'Openness', isReverse: false, order: 42 },
    { id: 'opn_07', text: '自分の世界観や価値観を探求するのが好きだ', category: 'Openness', isReverse: false, order: 43 },
    { id: 'opn_08', text: '型にはまった考え方をする方だ', category: 'Openness', isReverse: true, order: 44 },
];
