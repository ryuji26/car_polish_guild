import { Profile, Score, Post, Sponsor } from './supabase/types';

// ===== モックプロフィール =====
export const mockProfiles: Profile[] = [
    {
        id: '1',
        hunter_name: '鉄火の鍛治郎',
        title: 'ギルドマスター',
        avatar_url: null,
        role: 'master',
        regular_holidays: ['sunday', 'holiday'],
        bio: '研磨歴30年。鏡面仕上げのスペシャリスト。後進の育成に力を入れています。',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
    },
    {
        id: '2',
        hunter_name: '翠嵐の磨き手',
        title: '上級研磨師',
        avatar_url: null,
        role: 'examiner',
        regular_holidays: ['wednesday'],
        bio: '曲面研磨を得意とし、複雑な形状にも対応可能。検定官として品質管理を担当。',
        created_at: '2024-02-15T00:00:00Z',
        updated_at: '2024-02-15T00:00:00Z',
    },
    {
        id: '3',
        hunter_name: '白銀の新人',
        title: '見習い研磨師',
        avatar_url: null,
        role: 'member',
        regular_holidays: ['saturday', 'sunday'],
        bio: '研磨を始めて半年。まだまだ勉強中ですが、毎日精進しています。',
        created_at: '2024-06-01T00:00:00Z',
        updated_at: '2024-06-01T00:00:00Z',
    },
    {
        id: '4',
        hunter_name: '紅蓮の職人',
        title: '中級研磨師',
        avatar_url: null,
        role: 'member',
        regular_holidays: ['monday', 'tuesday'],
        bio: 'ヘアライン仕上げに情熱を注ぐ。金属の美しさを追求する日々。',
        created_at: '2024-03-10T00:00:00Z',
        updated_at: '2024-03-10T00:00:00Z',
    },
    {
        id: '5',
        hunter_name: '蒼穹の研師',
        title: '中級研磨師',
        avatar_url: null,
        role: 'member',
        regular_holidays: ['irregular'],
        bio: 'バフ仕上げの美しさに魅了され、日々技術を磨いています。',
        created_at: '2024-04-20T00:00:00Z',
        updated_at: '2024-04-20T00:00:00Z',
    },
    // ===== 協賛企業プロフィール =====
    {
        id: 'sp1',
        hunter_name: '三和研磨工業',
        title: '協賛企業',
        avatar_url: null,
        role: 'sponsor',
        regular_holidays: [],
        bio: '研磨材・コンパウンドの総合メーカー',
        created_at: '2024-01-10T00:00:00Z',
        updated_at: '2024-01-10T00:00:00Z',
    },
    {
        id: 'sp2',
        hunter_name: 'ポリッシュプロショップ',
        title: '協賛企業',
        avatar_url: null,
        role: 'sponsor',
        regular_holidays: [],
        bio: '研磨道具の専門販売店',
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-01T00:00:00Z',
    },
    {
        id: 'sp3',
        hunter_name: 'メタルコート・ジャパン',
        title: '協賛企業',
        avatar_url: null,
        role: 'sponsor',
        regular_holidays: [],
        bio: 'コーティング剤の研究開発企業',
        created_at: '2024-03-01T00:00:00Z',
        updated_at: '2024-03-01T00:00:00Z',
    },
];

// ===== モックスコア =====
export const mockScores: Score[] = [
    { id: 's1', user_id: '1', skill_a: 5, skill_b: 4, skill_c: 5, skill_d: 4, skill_e: 5, evaluated_by: null, updated_at: '2024-01-01T00:00:00Z' },
    { id: 's2', user_id: '2', skill_a: 4, skill_b: 5, skill_c: 3, skill_d: 4, skill_e: 4, evaluated_by: '1', updated_at: '2024-02-15T00:00:00Z' },
    { id: 's3', user_id: '3', skill_a: 2, skill_b: 1, skill_c: 1, skill_d: 2, skill_e: 1, evaluated_by: '2', updated_at: '2024-06-15T00:00:00Z' },
    { id: 's4', user_id: '4', skill_a: 3, skill_b: 3, skill_c: 2, skill_d: 5, skill_e: 3, evaluated_by: '1', updated_at: '2024-04-01T00:00:00Z' },
    { id: 's5', user_id: '5', skill_a: 3, skill_b: 2, skill_c: 3, skill_d: 2, skill_e: 5, evaluated_by: '2', updated_at: '2024-05-01T00:00:00Z' },
];

// ===== モック投稿 =====
export const mockPosts: Post[] = [
    {
        id: 'p1',
        author_id: '1',
        category: 'event',
        title: '第5回 鏡面研磨コンテスト開催のお知らせ',
        body: '来月の第1土曜日に鏡面研磨コンテストを開催します。腕に覚えのある方はぜひご参加ください。優勝者にはギルドマスターの称号を贈呈します。初心者の見学も大歓迎です！',
        image_url: null,
        created_at: '2024-12-01T10:00:00Z',
        updated_at: '2024-12-01T10:00:00Z',
    },
    {
        id: 'p2',
        author_id: '2',
        category: 'help',
        title: '急募：ステンレス製品の大量研磨案件',
        body: 'クライアントより大型案件の依頼が入りました。ステンレス製品50点の鏡面仕上げです。2週間以内に完了する必要があるため、協力いただける方を募集中。報酬は要相談。',
        image_url: null,
        created_at: '2024-12-05T14:30:00Z',
        updated_at: '2024-12-05T14:30:00Z',
    },
    {
        id: 'p3',
        author_id: '3',
        category: 'tech',
        title: 'アルミニウムのバフ研磨について質問',
        body: 'アルミニウム素材のバフ研磨で、どうしても細かい傷が残ってしまいます。番手の選択やバフの回転数など、アドバイスをいただけないでしょうか？現在は#1000から始めていますが...',
        image_url: null,
        created_at: '2024-12-08T09:15:00Z',
        updated_at: '2024-12-08T09:15:00Z',
    },
    {
        id: 'p4',
        author_id: '4',
        category: 'chat',
        title: '年末の忘年会について🍻',
        body: '今年も残りわずかとなりました！恒例の忘年会を企画しています。候補日は12/28（土）or 12/29（日）です。参加希望の方は希望日をお知らせください。場所はいつものギルド酒場です。',
        image_url: null,
        created_at: '2024-12-10T18:00:00Z',
        updated_at: '2024-12-10T18:00:00Z',
    },
    {
        id: 'p5',
        author_id: '1',
        category: 'tech',
        title: '新しいコンパウンドのレビュー',
        body: '最近入荷した新しいコンパウンド「ミラーフィニッシュPRO」を試してみました。従来品と比べてカットの速い印象。特にステンレスとの相性が良く、鏡面までの工程を1段階省略できました。',
        image_url: null,
        created_at: '2024-12-12T11:45:00Z',
        updated_at: '2024-12-12T11:45:00Z',
    },
];

// ===== モック協賛企業 =====
export const mockSponsors: Sponsor[] = [
    {
        id: 'sponsor1',
        user_id: 'sp1',
        company_name: '三和研磨工業株式会社',
        logo_url: null,
        website_url: 'https://example.com/sanwa',
        description: '創業50年の研磨材・コンパウンドの総合メーカー。プロ仕様の「ミラーフィニッシュ」シリーズは業界トップシェアを誇ります。鏡面仕上げに必要な全ての研磨材を取り揃えております。',
        ad_image_url: null,
        plan: 'gold',
        display_order: 1,
        is_active: true,
        created_at: '2024-01-10T00:00:00Z',
        updated_at: '2024-01-10T00:00:00Z',
    },
    {
        id: 'sponsor2',
        user_id: 'sp2',
        company_name: 'ポリッシュプロショップ',
        logo_url: null,
        website_url: 'https://example.com/polish-pro',
        description: '研磨のプロフェッショナルが選ぶ道具を厳選して販売。バフ、ペーパー、コンパウンドはもちろん、最新のポリッシャーまで幅広く取り扱い。ギルドメンバー限定の特別割引あり！',
        ad_image_url: null,
        plan: 'silver',
        display_order: 2,
        is_active: true,
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-01T00:00:00Z',
    },
    {
        id: 'sponsor3',
        user_id: 'sp3',
        company_name: 'メタルコート・ジャパン',
        logo_url: null,
        website_url: 'https://example.com/metalcoat',
        description: '最先端のナノテクノロジーを活用したコーティング剤を開発。研磨後の保護に最適な「シールドコート」は、驚異の撥水性と耐久性を実現。サンプル無料配布中。',
        ad_image_url: null,
        plan: 'bronze',
        display_order: 3,
        is_active: true,
        created_at: '2024-03-01T00:00:00Z',
        updated_at: '2024-03-01T00:00:00Z',
    },
];

// ===== ヘルパー =====
export function getProfileById(id: string): Profile | undefined {
    return mockProfiles.find(p => p.id === id);
}

export function getScoreByUserId(userId: string): Score | undefined {
    return mockScores.find(s => s.user_id === userId);
}

export function getPostsWithAuthors(): (Post & { author: Profile })[] {
    return mockPosts.map(post => ({
        ...post,
        author: getProfileById(post.author_id)!,
    })).filter(post => post.author);
}

/** ハンター名簿用: sponsorロールを除外 */
export function getHunterProfiles(): Profile[] {
    return mockProfiles.filter(p => p.role !== 'sponsor');
}

export function getSponsorById(id: string): Sponsor | undefined {
    return mockSponsors.find(s => s.id === id);
}

export function getActiveSponsors(): Sponsor[] {
    return mockSponsors
        .filter(s => s.is_active)
        .sort((a, b) => a.display_order - b.display_order);
}
