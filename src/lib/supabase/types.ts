// ===== Database Types =====

export interface Profile {
    id: string;
    hunter_name: string;
    title: string;
    avatar_url: string | null;
    role: 'master' | 'examiner' | 'member';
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
