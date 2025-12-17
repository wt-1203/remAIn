export type Category = 'Extraversion' | 'Agreeableness' | 'Conscientiousness' | 'Neuroticism' | 'Openness';

export type LocalizedText = {
    ja: string;
    en: string;
};

export interface QuestionData {
    id: string;
    text: LocalizedText;
    category: Category;
    isReverse: boolean;
    order: number;
}

export const QUESTIONS: QuestionData[] = [
    // Extraversion
    { id: 'ext_01', text: { ja: '人と一緒にいると元気が出る', en: 'I feel energized when I am with other people.' }, category: 'Extraversion', isReverse: false, order: 1 },
    { id: 'ext_02', text: { ja: '初対面の人と話すのが苦にならない', en: 'I do not mind talking to strangers.' }, category: 'Extraversion', isReverse: false, order: 2 },
    { id: 'ext_03', text: { ja: '話し手になることが多い', en: 'I am often the one doing the talking.' }, category: 'Extraversion', isReverse: false, order: 3 },
    { id: 'ext_04', text: { ja: '人前で注目されても平気だ', en: 'I am comfortable being the center of attention.' }, category: 'Extraversion', isReverse: false, order: 4 },
    { id: 'ext_05', text: { ja: '活発でエネルギッシュだと思う', en: 'I consider myself active and energetic.' }, category: 'Extraversion', isReverse: false, order: 5 },
    { id: 'ext_06', text: { ja: 'よく笑ったり冗談を言ったりする', en: 'I often laugh or tell jokes.' }, category: 'Extraversion', isReverse: false, order: 6 },
    { id: 'ext_07', text: { ja: '賑やかな場所が好きだ', en: 'I like bustling and lively places.' }, category: 'Extraversion', isReverse: false, order: 7 },
    { id: 'ext_08', text: { ja: '社交的だとよく言われる', en: 'People often say I am sociable.' }, category: 'Extraversion', isReverse: false, order: 8 },
    { id: 'ext_09', text: { ja: '静かで控えめな方だ', en: 'I am rather quiet and reserved.' }, category: 'Extraversion', isReverse: true, order: 9 },

    // Agreeableness
    { id: 'agr_01', text: { ja: '人を助けることに喜びを感じる', en: 'I find joy in helping others.' }, category: 'Agreeableness', isReverse: false, order: 10 },
    { id: 'agr_02', text: { ja: '他人の気持ちに共感しやすい', en: 'I empathize easily with others\' feelings.' }, category: 'Agreeableness', isReverse: false, order: 11 },
    { id: 'agr_03', text: { ja: '争いごとはできるだけ避けたい', en: 'I try to avoid conflict as much as possible.' }, category: 'Agreeableness', isReverse: false, order: 12 },
    { id: 'agr_04', text: { ja: '人を信じやすい方だ', en: 'I tend to trust people easily.' }, category: 'Agreeableness', isReverse: false, order: 13 },
    { id: 'agr_05', text: { ja: '周囲の人に親切だとよく言われる', en: 'People often say I am kind to those around me.' }, category: 'Agreeableness', isReverse: false, order: 14 },
    { id: 'agr_06', text: { ja: '他人の欠点を批判しがちだ', en: 'I tend to be critical of others\' faults.' }, category: 'Agreeableness', isReverse: true, order: 15 },
    { id: 'agr_07', text: { ja: '人に対して思いやりを持って接する', en: 'I treat people with compassion.' }, category: 'Agreeableness', isReverse: false, order: 16 },
    { id: 'agr_08', text: { ja: '強く自己主張するより協調を優先する', en: 'I prioritize cooperation over asserting myself strongly.' }, category: 'Agreeableness', isReverse: false, order: 17 },
    { id: 'agr_09', text: { ja: '冷たい人だと思われることがある', en: 'I can sometimes be perceived as cold.' }, category: 'Agreeableness', isReverse: true, order: 18 },

    // Conscientiousness
    { id: 'con_01', text: { ja: '計画を立てて物事を進める', en: 'I make plans and follow through with them.' }, category: 'Conscientiousness', isReverse: false, order: 19 },
    { id: 'con_02', text: { ja: '締め切りや約束は必ず守る', en: 'I always keep deadlines and promises.' }, category: 'Conscientiousness', isReverse: false, order: 20 },
    { id: 'con_03', text: { ja: '整理整頓を心がけている', en: 'I try to keep things organized and tidy.' }, category: 'Conscientiousness', isReverse: false, order: 21 },
    { id: 'con_04', text: { ja: '小さなことにも注意を払う', en: 'I pay attention to small details.' }, category: 'Conscientiousness', isReverse: false, order: 22 },
    { id: 'con_05', text: { ja: '長期的な目標を意識して行動する', en: 'I act with long-term goals in mind.' }, category: 'Conscientiousness', isReverse: false, order: 23 },
    { id: 'con_06', text: { ja: '物事を先延ばしにしがちだ', en: 'I tend to procrastinate.' }, category: 'Conscientiousness', isReverse: true, order: 24 },
    { id: 'con_07', text: { ja: '自分に厳しく規律正しい方だ', en: 'I am strict with myself and disciplined.' }, category: 'Conscientiousness', isReverse: false, order: 25 },
    { id: 'con_08', text: { ja: '仕事を途中で投げ出すことはほとんどない', en: 'I almost never leave a job unfinished.' }, category: 'Conscientiousness', isReverse: false, order: 26 },
    { id: 'con_09', text: { ja: '無計画に動くことが多い', en: 'I often act without a plan.' }, category: 'Conscientiousness', isReverse: true, order: 27 },

    // Neuroticism
    { id: 'neu_01', text: { ja: 'ちょっとしたことで不安になりやすい', en: 'I get anxious easily over small things.' }, category: 'Neuroticism', isReverse: false, order: 28 },
    { id: 'neu_02', text: { ja: '気分の浮き沈みが激しい', en: 'My mood swings are quite intense.' }, category: 'Neuroticism', isReverse: false, order: 29 },
    { id: 'neu_03', text: { ja: 'ストレスでイライラすることが多い', en: 'I often feel irritable due to stress.' }, category: 'Neuroticism', isReverse: false, order: 30 },
    { id: 'neu_04', text: { ja: '将来のことを心配しすぎる', en: 'I worry too much about the future.' }, category: 'Neuroticism', isReverse: false, order: 31 },
    { id: 'neu_05', text: { ja: '些細なことで落ち込む', en: 'I get depressed over trivial matters.' }, category: 'Neuroticism', isReverse: false, order: 32 },
    { id: 'neu_06', text: { ja: '緊張しやすい方だ', en: 'I tend to get nervous easily.' }, category: 'Neuroticism', isReverse: false, order: 33 },
    { id: 'neu_07', text: { ja: '感情をコントロールしにくいと感じる', en: 'I find it hard to control my emotions.' }, category: 'Neuroticism', isReverse: false, order: 34 },
    { id: 'neu_08', text: { ja: 'プレッシャーの中でも冷静でいられる', en: 'I can stay calm even under pressure.' }, category: 'Neuroticism', isReverse: true, order: 35 },
    { id: 'neu_09', text: { ja: '普段から心配事が少ない', en: 'I generally have few worries.' }, category: 'Neuroticism', isReverse: true, order: 36 },

    // Openness
    { id: 'opn_01', text: { ja: '新しいアイデアを考えるのが好きだ', en: 'I enjoy coming up with new ideas.' }, category: 'Openness', isReverse: false, order: 37 },
    { id: 'opn_02', text: { ja: '芸術や音楽に強い関心を持っている', en: 'I have a strong interest in art and music.' }, category: 'Openness', isReverse: false, order: 38 },
    { id: 'opn_03', text: { ja: '想像力が豊かだと言われる', en: 'People say I have a rich imagination.' }, category: 'Openness', isReverse: false, order: 39 },
    { id: 'opn_04', text: { ja: '新しい経験や体験を求める', en: 'I seek out new experiences.' }, category: 'Openness', isReverse: false, order: 40 },
    { id: 'opn_05', text: { ja: '伝統的なやり方に縛られるのは嫌いだ', en: 'I dislike being bound by traditional ways.' }, category: 'Openness', isReverse: false, order: 41 },
    { id: 'opn_06', text: { ja: '哲学的・抽象的なことを考えるのが好きだ', en: 'I like thinking about philosophical and abstract concepts.' }, category: 'Openness', isReverse: false, order: 42 },
    { id: 'opn_07', text: { ja: '自分の世界観や価値観を探求するのが好きだ', en: 'I enjoy exploring my own worldview and values.' }, category: 'Openness', isReverse: false, order: 43 },
    { id: 'opn_08', text: { ja: '型にはまった考え方をする方だ', en: 'I tend to think in conventional ways.' }, category: 'Openness', isReverse: true, order: 44 },
];
