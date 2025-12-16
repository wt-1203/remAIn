export type WorkCategory =
    | 'CareerOrientation'
    | 'OrganizationalFit'
    | 'RoleSuitability'
    | 'Expertise'
    | 'Motivation'
    | 'WorkStyle';

export interface QuestionData {
    id: string;
    text: string;
    category: WorkCategory;
    isReverse: boolean;
    order: number;
}

export const WORK_QUESTIONS: QuestionData[] = [
    // キャリア志向（成長 vs 安定）
    { id: 'wrk_car_01', text: '将来のキャリアは「安定」より「成長」を優先したい', category: 'CareerOrientation', isReverse: false, order: 1 },
    { id: 'wrk_car_02', text: '長期的に安心できる環境に強く惹かれる', category: 'CareerOrientation', isReverse: true, order: 2 },

    // 組織適性（スタートアップ vs 大企業）
    { id: 'wrk_org_01', text: '大企業の安定よりも、小さな組織での挑戦を好む', category: 'OrganizationalFit', isReverse: false, order: 3 },
    { id: 'wrk_org_02', text: '少人数でスピード感のある仕事が自分に合っている', category: 'OrganizationalFit', isReverse: false, order: 4 },

    // 役割適性（リーダー vs サポーター）
    { id: 'wrk_rol_01', text: '自分が前に出てチームを引っ張ることにやりがいを感じる', category: 'RoleSuitability', isReverse: false, order: 5 },
    { id: 'wrk_rol_02', text: '人をまとめて導くよりも、支える役割を好む', category: 'RoleSuitability', isReverse: true, order: 6 },

    // 専門性（ゼネラリスト vs スペシャリスト）
    { id: 'wrk_exp_01', text: '一つの専門を深めたいよりも、幅広い経験をしたい', category: 'Expertise', isReverse: false, order: 7 },
    { id: 'wrk_exp_02', text: '特定分野で専門性を高める方が自分らしい', category: 'Expertise', isReverse: true, order: 8 },

    // 動機付け（待遇 vs やりがい）
    { id: 'wrk_mot_01', text: '給与や待遇よりも、やりがいを重視する', category: 'Motivation', isReverse: false, order: 9 },
    { id: 'wrk_mot_02', text: '自分の成長よりも収入や地位を重視する', category: 'Motivation', isReverse: true, order: 10 },

    // 働き方・価値観（制度重視 vs 自由）
    { id: 'wrk_sty_01', text: '明確なルールや制度よりも、自由度の高い環境を好む', category: 'WorkStyle', isReverse: false, order: 11 },
    { id: 'wrk_sty_02', text: 'ワークライフバランスよりも仕事優先の方が自分らしい', category: 'WorkStyle', isReverse: false, order: 12 },
];
