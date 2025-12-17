export type WorkCategory =
    | 'CareerOrientation'
    | 'OrganizationalFit'
    | 'RoleSuitability'
    | 'Expertise'
    | 'Motivation'
    | 'WorkStyle';

export type LocalizedText = {
    ja: string;
    en: string;
};

export interface QuestionData {
    id: string;
    text: LocalizedText;
    category: WorkCategory;
    isReverse: boolean;
    order: number;
}

export const WORK_QUESTIONS: QuestionData[] = [
    // キャリア志向（成長 vs 安定）
    { id: 'wrk_car_01', text: { ja: '将来のキャリアは「安定」より「成長」を優先したい', en: 'I prioritize "growth" over "stability" in my future career.' }, category: 'CareerOrientation', isReverse: false, order: 1 },
    { id: 'wrk_car_02', text: { ja: '長期的に安心できる環境に強く惹かれる', en: 'I am strongly attracted to an environment where I can feel secure in the long term.' }, category: 'CareerOrientation', isReverse: true, order: 2 },

    // 組織適性（スタートアップ vs 大企業）
    { id: 'wrk_org_01', text: { ja: '大企業の安定よりも、小さな組織での挑戦を好む', en: 'I prefer challenges in a small organization over the stability of a large enterprise.' }, category: 'OrganizationalFit', isReverse: false, order: 3 },
    { id: 'wrk_org_02', text: { ja: '少人数でスピード感のある仕事が自分に合っている', en: 'Work that is fast-paced and involves a small number of people suits me.' }, category: 'OrganizationalFit', isReverse: false, order: 4 },

    // 役割適性（リーダー vs サポーター）
    { id: 'wrk_rol_01', text: { ja: '自分が前に出てチームを引っ張ることにやりがいを感じる', en: 'I feel fulfilled when I take the lead and guide the team.' }, category: 'RoleSuitability', isReverse: false, order: 5 },
    { id: 'wrk_rol_02', text: { ja: '人をまとめて導くよりも、支える役割を好む', en: 'I prefer a supporting role over organizing and leading people.' }, category: 'RoleSuitability', isReverse: true, order: 6 },

    // 専門性（ゼネラリスト vs スペシャリスト）
    { id: 'wrk_exp_01', text: { ja: '一つの専門を深めたいよりも、幅広い経験をしたい', en: 'I want to gain broad experience rather than deepening one specialty.' }, category: 'Expertise', isReverse: false, order: 7 },
    { id: 'wrk_exp_02', text: { ja: '特定分野で専門性を高める方が自分らしい', en: 'It feels more like me to enhance expertise in a specific field.' }, category: 'Expertise', isReverse: true, order: 8 },

    // 動機付け（待遇 vs やりがい）
    { id: 'wrk_mot_01', text: { ja: '給与や待遇よりも、やりがいを重視する', en: 'I value fulfillment over salary and benefits.' }, category: 'Motivation', isReverse: false, order: 9 },
    { id: 'wrk_mot_02', text: { ja: '自分の成長よりも収入や地位を重視する', en: 'I value income and status over my own growth.' }, category: 'Motivation', isReverse: true, order: 10 },

    // 働き方・価値観（制度重視 vs 自由）
    { id: 'wrk_sty_01', text: { ja: '明確なルールや制度よりも、自由度の高い環境を好む', en: 'I prefer an environment with a high degree of freedom over clear rules and systems.' }, category: 'WorkStyle', isReverse: false, order: 11 },
    { id: 'wrk_sty_02', text: { ja: 'ワークライフバランスよりも仕事優先の方が自分らしい', en: 'Prioritizing work over work-life balance feels more like me.' }, category: 'WorkStyle', isReverse: false, order: 12 },
];
