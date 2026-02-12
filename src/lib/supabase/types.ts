// ===== Database Types =====

export interface Profile {
    id: string;
    hunter_name: string;
    title: string;
    avatar_url: string | null;
    role: 'master' | 'examiner' | 'member' | 'sponsor';
    regular_holidays: string[];
    bio: string;
    created_at: string;
    updated_at: string;
}

export interface Score {
    id: string;
    user_id: string;
    skill_a: number;
    skill_b: number;
    skill_c: number;
    skill_d: number;
    skill_e: number;
    evaluated_by: string | null;
    updated_at: string;
}

export interface Post {
    id: string;
    author_id: string;
    category: 'help' | 'event' | 'tech' | 'chat';
    title: string;
    body: string;
    image_url: string | null;
    created_at: string;
    updated_at: string;
    // Joined
    author?: Profile;
}

export interface Sponsor {
    id: string;
    user_id: string;
    company_name: string;
    logo_url: string | null;
    website_url: string | null;
    description: string;
    ad_image_url: string | null;
    plan: 'gold' | 'silver' | 'bronze';
    display_order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}
