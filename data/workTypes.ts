export type LocalizedText = {
    ja: string;
    en: string;
};

export interface WorkType {
    id: string;
    name: LocalizedText;
    alias: LocalizedText;
    description: LocalizedText;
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
        name: { ja: '開拓指導者（フロンティアリーダー）', en: 'Frontier Leader' },
        alias: { ja: '小さな組織で多様な経験を活かし、先頭に立つ挑戦者', en: 'The Challenger Leading Small Orgs' },
        description: { ja: '成長志向が強く、スタートアップ環境でリーダーシップと幅広いスキルを発揮するタイプ。', en: 'A growth-oriented leader who excels in startup environments with a wide range of skills.' },
        conditions: { growth: 'high', startup: 'high', leader: 'high', generalist: 'high' }
    },
    {
        id: 'pioneer_expert',
        name: { ja: '先駆専門家（パイオニアエキスパート）', en: 'Pioneer Expert' },
        alias: { ja: '専門性を武器に新市場を切り開く指揮官', en: 'The Expert Commander' },
        description: { ja: '成長とスタートアップ環境を好むが、専門性を深めることを重視するリーダータイプ。', en: 'A leader who values deepening expertise while thriving in growth and startup environments.' },
        conditions: { growth: 'high', startup: 'high', leader: 'high', generalist: 'low' }
    },
    {
        id: 'challenge_navigator',
        name: { ja: '挑戦航路士（チャレンジナビゲーター）', en: 'Challenge Navigator' },
        alias: { ja: '柔軟に立ち回り、多方面でチームを支える参謀', en: 'The Flexible Strategist' },
        description: { ja: '成長志向でスタートアップ向きだが、リーダーよりは参謀として幅広く活躍するタイプ。', en: 'Growth-oriented and suited for startups, acting effectively as a strategist rather than a leader.' },
        conditions: { growth: 'high', startup: 'high', leader: 'low', generalist: 'high' }
    },
    {
        id: 'boost_engineer',
        name: { ja: '成長技師（ブーストエンジニア）', en: 'Boost Engineer' },
        alias: { ja: '専門力で新規事業を底支えする縁の下の力持ち', en: 'The Expert Supporter' },
        description: { ja: '成長志向と専門性を持ち、スタートアップ環境で実務を支える役割を好むタイプ。', en: 'Possesses growth mindset and expertise, prefers supporting operations in startup environments.' },
        conditions: { growth: 'high', startup: 'high', leader: 'low', generalist: 'low' }
    },
    {
        id: 'innovation_captain',
        name: { ja: '革新隊長（イノベーションキャプテン）', en: 'Innovation Captain' },
        alias: { ja: '大組織で幅広く人を動かし、変革を推進するリーダー', en: 'The Corporate Reformer' },
        description: { ja: '大企業での変革を好み、リーダーシップと幅広い視野で組織を動かすタイプ。', en: 'Prefers innovation in large enterprises, moving the organization with leadership and broad perspective.' },
        conditions: { growth: 'high', startup: 'low', leader: 'high', generalist: 'high' }
    },
    {
        id: 'strategic_architect',
        name: { ja: '戦略設計士（ストラテジックアーキテクト）', en: 'Strategic Architect' },
        alias: { ja: '専門分野を極めつつ、変革の先頭に立つ設計者', en: 'The Expert Strategist' },
        description: { ja: '大企業において高い専門性を発揮しながらリーダーシップを取る戦略家タイプ。', en: 'A strategist who exercises leadership while demonstrating high expertise in large enterprises.' },
        conditions: { growth: 'high', startup: 'low', leader: 'high', generalist: 'low' }
    },
    {
        id: 'career_builder',
        name: { ja: '経歴築士（キャリアビルダー）', en: 'Career Builder' },
        alias: { ja: '多様な部署経験を積み、大組織で存在感を発揮', en: 'The Steady Climber' },
        description: { ja: '大企業で幅広いキャリアを積みながら成長を目指す、堅実なキャリア構築タイプ。', en: 'A steady career builder aiming for growth while gaining broad experience in large enterprises.' },
        conditions: { growth: 'high', startup: 'low', leader: 'low', generalist: 'high' }
    },
    {
        id: 'knowledge_advisor',
        name: { ja: '知識助言者（ナレッジアドバイザー）', en: 'Knowledge Advisor' },
        alias: { ja: '専門的知識で組織の成長を下支えする助言者', en: 'The Expert Advisor' },
        description: { ja: '大企業内で専門知識を活かし、組織の成長をサポートすることにやりがいを感じるタイプ。', en: 'Finds fulfillment in supporting organizational growth using expert knowledge in large enterprises.' },
        conditions: { growth: 'high', startup: 'low', leader: 'low', generalist: 'low' }
    },
    {
        id: 'team_guardian',
        name: { ja: '組守護者（チームガーディアン）', en: 'Team Guardian' },
        alias: { ja: '小規模組織を守り、安定した成果をもたらすリーダー', en: 'The Small Org Protector' },
        description: { ja: '安定を好むが、小規模な組織でリーダーシップと幅広い対応力を発揮する守護者タイプ。', en: 'Prefers stability but exercises leadership and versatility in small organizations.' },
        conditions: { growth: 'low', startup: 'high', leader: 'high', generalist: 'high' }
    },
    {
        id: 'craft_master',
        name: { ja: '技匠導師（クラフトマスター）', en: 'Craft Master' },
        alias: { ja: '特定技術を武器に小さな組織を安定的に導く職人型リーダー', en: 'The Artisan Leader' },
        description: { ja: '小規模組織で専門技術を磨きながら、チームを安定的に導く職人気質のリーダー。', en: 'An artisan-style leader who refines skills and stably guides the team in small organizations.' },
        conditions: { growth: 'low', startup: 'high', leader: 'high', generalist: 'low' }
    },
    {
        id: 'operation_supporter',
        name: { ja: '業務補佐人（オペレーションサポーター）', en: 'Operation Supporter' },
        alias: { ja: '日々の業務を広く支え、安心感を与える補佐役', en: 'The Reliable Operator' },
        description: { ja: '小規模組織で幅広い業務をこなし、日々の安定を支える実務の要。', en: 'The cornerstone of operations, handling a wide range of tasks to support stability in small organizations.' },
        conditions: { growth: 'low', startup: 'high', leader: 'low', generalist: 'high' }
    },
    {
        id: 'technical_stadium',
        name: { ja: '技術堅守士（テクニカルステディアム）', en: 'Technical Steady' },
        alias: { ja: '専門領域に集中し、小さな組織を安定的に支える専門家', en: 'The Technical Specialist' },
        description: { ja: '小規模組織で専門分野に集中し、安定的に貢献することを好む専門家タイプ。', en: 'A specialist who prefers to focus on their field and contribute stably in small organizations.' },
        conditions: { growth: 'low', startup: 'high', leader: 'low', generalist: 'low' }
    },
    {
        id: 'corporate_manager',
        name: { ja: '組織管理者（コーポレートマネージャー）', en: 'Corporate Manager' },
        alias: { ja: '安定した環境で幅広く組織を運営する堅実な管理者', en: 'The Steady Manager' },
        description: { ja: '大企業の安定した環境で、幅広い業務を管理・運営する堅実なリーダータイプ。', en: 'A solid leader type who manages and operates a wide range of tasks in a stable corporate environment.' },
        conditions: { growth: 'low', startup: 'low', leader: 'high', generalist: 'high' }
    },
    {
        id: 'system_director',
        name: { ja: '制御監督者（システムディレクター）', en: 'System Director' },
        alias: { ja: '大組織の専門領域をまとめ、持続的成果を導く責任者', en: 'The Technical Director' },
        description: { ja: '大企業において特定領域を統括し、専門性とリーダーシップで安定をもたらすタイプ。', en: 'Oversees specific areas in large enterprises, bringing stability through expertise and leadership.' },
        conditions: { growth: 'low', startup: 'low', leader: 'high', generalist: 'low' }
    },
    {
        id: 'process_keeper',
        name: { ja: '過程守護人（プロセスキーパー）', en: 'Process Keeper' },
        alias: { ja: '定められた手順を忠実に守り、大組織を安定化させる支援者', en: 'The Procedure Guardian' },
        description: { ja: '大企業でルールやプロセスを重視し、組織の安定稼働を幅広く支えるタイプ。', en: 'Values rules and processes in large enterprises, supporting the stable operation of the organization.' },
        conditions: { growth: 'low', startup: 'low', leader: 'low', generalist: 'high' }
    },
    {
        id: 'security_analyst',
        name: { ja: '安全解析士（セキュリティアナリスト）', en: 'Security Analyst' },
        alias: { ja: '安定的な専門スキルを発揮し、大組織のリスクを最小化', en: 'The Risk Minimizer' },
        description: { ja: '大企業で専門性を発揮してリスクを管理し、組織の安全と安定を守るタイプ。', en: 'Demonstrates expertise to manage risk and protect the safety and stability of large organizations.' },
        conditions: { growth: 'low', startup: 'low', leader: 'low', generalist: 'low' }
    }
];

export const determineWorkType = (averages: Record<string, number>): WorkType | null => {
    // Threshold is 3.0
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
