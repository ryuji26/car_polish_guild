// ===== カテゴリ定義 =====
export const CATEGORIES = {
  help: { label: '【ヘルプ募集】', icon: '⚔️', color: 'ember' },
  event: { label: '【イベント】', icon: '🏰', color: 'brass' },
  tech: { label: '【技術相談】', icon: '🔧', color: 'silver' },
  chat: { label: '【雑談】', icon: '🍺', color: 'parchment' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

// ===== 曜日定義 =====
export const WEEKDAYS = [
  { key: 'monday', label: '月曜日' },
  { key: 'tuesday', label: '火曜日' },
  { key: 'wednesday', label: '水曜日' },
  { key: 'thursday', label: '木曜日' },
  { key: 'friday', label: '金曜日' },
  { key: 'saturday', label: '土曜日' },
  { key: 'sunday', label: '日曜日' },
  { key: 'holiday', label: '祝日' },
  { key: 'irregular', label: '不定休' },
] as const;

export type WeekdayKey = (typeof WEEKDAYS)[number]['key'];

// ===== スキル項目定義 =====
export const SKILL_LABELS = [
  { key: 'skill_a', label: '平面研磨', short: 'A' },
  { key: 'skill_b', label: '曲面研磨', short: 'B' },
  { key: 'skill_c', label: '鏡面仕上', short: 'C' },
  { key: 'skill_d', label: 'ヘアライン', short: 'D' },
  { key: 'skill_e', label: 'バフ仕上', short: 'E' },
] as const;

// ===== ロール定義 =====
export const ROLES = {
  master: { label: 'ギルドマスター', badge: '👑', color: 'guild-brass' },
  examiner: { label: '検定官', badge: '⚖️', color: 'guild-ember' },
  member: { label: 'メンバー', badge: '🛡️', color: 'guild-stone' },
  sponsor: { label: '協賛企業', badge: '🏢', color: 'guild-silver' },
} as const;

export type RoleKey = keyof typeof ROLES;
