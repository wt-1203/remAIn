export interface WorkType {
    id: string;
    name: string;
    alias: string;
    description: string;
    conditions: {
        growth: 'high' | 'low';
        startup: 'high' | 'low';
        leader: 'high' | 'low';
        generalist: 'high' | 'low';
    };
}

export const WORK_TYPES: WorkType[] = [
    {
        id: 'frontier_leader',
        name: '開拓指導者（フロンティアリーダー）',
        alias: '小さな組織で多様な経験を活かし、先頭に立つ挑戦者',
        description: '成長志向が強く、スタートアップ環境でリーダーシップと幅広いスキルを発揮するタイプ。',
        conditions: { growth: 'high', startup: 'high', leader: 'high', generalist: 'high' }
    },
    {
        id: 'pioneer_expert',
        name: '先駆専門家（パイオニアエキスパート）',
        alias: '専門性を武器に新市場を切り開く指揮官',
        description: '成長とスタートアップ環境を好むが、専門性を深めることを重視するリーダータイプ。',
        conditions: { growth: 'high', startup: 'high', leader: 'high', generalist: 'low' }
    },
    {
        id: 'challenge_navigator',
        name: '挑戦航路士（チャレンジナビゲーター）',
        alias: '柔軟に立ち回り、多方面でチームを支える参謀',
        description: '成長志向でスタートアップ向きだが、リーダーよりは参謀として幅広く活躍するタイプ。',
        conditions: { growth: 'high', startup: 'high', leader: 'low', generalist: 'high' }
    },
    {
        id: 'boost_engineer',
        name: '成長技師（ブーストエンジニア）',
        alias: '専門力で新規事業を底支えする縁の下の力持ち',
        description: '成長志向と専門性を持ち、スタートアップ環境で実務を支える役割を好むタイプ。',
        conditions: { growth: 'high', startup: 'high', leader: 'low', generalist: 'low' }
    },
    {
        id: 'innovation_captain',
        name: '革新隊長（イノベーションキャプテン）',
        alias: '大組織で幅広く人を動かし、変革を推進するリーダー',
        description: '大企業での変革を好み、リーダーシップと幅広い視野で組織を動かすタイプ。',
        conditions: { growth: 'high', startup: 'low', leader: 'high', generalist: 'high' }
    },
    {
        id: 'strategic_architect',
        name: '戦略設計士（ストラテジックアーキテクト）',
        alias: '専門分野を極めつつ、変革の先頭に立つ設計者',
        description: '大企業において高い専門性を発揮しながらリーダーシップを取る戦略家タイプ。',
        conditions: { growth: 'high', startup: 'low', leader: 'high', generalist: 'low' }
    },
    {
        id: 'career_builder',
        name: '経歴築士（キャリアビルダー）',
        alias: '多様な部署経験を積み、大組織で存在感を発揮',
        description: '大企業で幅広いキャリアを積みながら成長を目指す、堅実なキャリア構築タイプ。',
        conditions: { growth: 'high', startup: 'low', leader: 'low', generalist: 'high' }
    },
    {
        id: 'knowledge_advisor',
        name: '知識助言者（ナレッジアドバイザー）',
        alias: '専門的知識で組織の成長を下支えする助言者',
        description: '大企業内で専門知識を活かし、組織の成長をサポートすることにやりがいを感じるタイプ。',
        conditions: { growth: 'high', startup: 'low', leader: 'low', generalist: 'low' }
    },
    {
        id: 'team_guardian',
        name: '組守護者（チームガーディアン）',
        alias: '小規模組織を守り、安定した成果をもたらすリーダー',
        description: '安定を好むが、小規模な組織でリーダーシップと幅広い対応力を発揮する守護者タイプ。',
        conditions: { growth: 'low', startup: 'high', leader: 'high', generalist: 'high' }
    },
    {
        id: 'craft_master',
        name: '技匠導師（クラフトマスター）',
        alias: '特定技術を武器に小さな組織を安定的に導く職人型リーダー',
        description: '小規模組織で専門技術を磨きながら、チームを安定的に導く職人気質のリーダー。',
        conditions: { growth: 'low', startup: 'high', leader: 'high', generalist: 'low' }
    },
    {
        id: 'operation_supporter',
        name: '業務補佐人（オペレーションサポーター）',
        alias: '日々の業務を広く支え、安心感を与える補佐役',
        description: '小規模組織で幅広い業務をこなし、日々の安定を支える実務の要。',
        conditions: { growth: 'low', startup: 'high', leader: 'low', generalist: 'high' }
    },
    {
        id: 'technical_stadium', // Assuming 'Stadium' -> 'Steady'? User wrote 'テクニカルステディアム'.
        name: '技術堅守士（テクニカルステディアム）',
        alias: '専門領域に集中し、小さな組織を安定的に支える専門家',
        description: '小規模組織で専門分野に集中し、安定的に貢献することを好む専門家タイプ。',
        conditions: { growth: 'low', startup: 'high', leader: 'low', generalist: 'low' }
    },
    {
        id: 'corporate_manager',
        name: '組織管理者（コーポレートマネージャー）',
        alias: '安定した環境で幅広く組織を運営する堅実な管理者',
        description: '大企業の安定した環境で、幅広い業務を管理・運営する堅実なリーダータイプ。',
        conditions: { growth: 'low', startup: 'low', leader: 'high', generalist: 'high' }
    },
    {
        id: 'system_director',
        name: '制御監督者（システムディレクター）',
        alias: '大組織の専門領域をまとめ、持続的成果を導く責任者',
        description: '大企業において特定領域を統括し、専門性とリーダーシップで安定をもたらすタイプ。',
        conditions: { growth: 'low', startup: 'low', leader: 'high', generalist: 'low' }
    },
    {
        id: 'process_keeper',
        name: '過程守護人（プロセスキーパー）',
        alias: '定められた手順を忠実に守り、大組織を安定化させる支援者',
        description: '大企業でルールやプロセスを重視し、組織の安定稼働を幅広く支えるタイプ。',
        conditions: { growth: 'low', startup: 'low', leader: 'low', generalist: 'high' }
    },
    {
        id: 'security_analyst',
        name: '安全解析士（セキュリティアナリスト）',
        alias: '安定的な専門スキルを発揮し、大組織のリスクを最小化',
        description: '大企業で専門性を発揮してリスクを管理し、組織の安全と安定を守るタイプ。',
        conditions: { growth: 'low', startup: 'low', leader: 'low', generalist: 'low' }
    }
];

export const determineWorkType = (averages: Record<string, number>): WorkType | null => {
    const isHigh = (val: number) => val >= 3.0;

    // Mapping:
    // Growth = CareerOrientation (High = Growth)
    const growth = isHigh(averages['CareerOrientation']) ? 'high' : 'low';

    // Startup = OrganizationalFit (High = Startup)
    const startup = isHigh(averages['OrganizationalFit']) ? 'high' : 'low';

    // Leader = RoleSuitability (High = Leader)
    const leader = isHigh(averages['RoleSuitability']) ? 'high' : 'low';

    // Generalist = Expertise (High = Generalist)
    const generalist = isHigh(averages['Expertise']) ? 'high' : 'low';

    return WORK_TYPES.find(type =>
        type.conditions.growth === growth &&
        type.conditions.startup === startup &&
        type.conditions.leader === leader &&
        type.conditions.generalist === generalist
    ) || null;
};
