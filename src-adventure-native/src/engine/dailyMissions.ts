export type DailyMetric = 'battlesWon' | 'cardsPlayed' | 'nodesExplored' | 'eliteDefeats' | 'bossDefeats';

export interface ActivityCounters {
  battlesWon: number;
  cardsPlayed: number;
  nodesExplored: number;
  eliteDefeats: number;
  bossDefeats: number;
}

export interface DailyProgress {
  date: string;
  daily: ActivityCounters;
  lifetime: ActivityCounters;
  claimedMissionIds: string[];
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  metric: DailyMetric;
  target: number;
  reward: number;
}

export const DAILY_MISSIONS: readonly DailyMission[] = [
  { id: 'win-two-battles', title: 'Win 2 battles', description: 'Defeat two enemies in Adventure.', metric: 'battlesWon', target: 2, reward: 100 },
  { id: 'play-twelve-cards', title: 'Play 12 cards', description: 'Successfully play cards during battles.', metric: 'cardsPlayed', target: 12, reward: 80 },
  { id: 'explore-four-places', title: 'Explore 4 places', description: 'Visit four new locations on the world map.', metric: 'nodesExplored', target: 4, reward: 90 },
];

const STORAGE_KEY = 'eternal_deck_daily_missions_v1';
const zeroCounters = (): ActivityCounters => ({
  battlesWon: 0, cardsPlayed: 0, nodesExplored: 0, eliteDefeats: 0, bossDefeats: 0,
});

function localDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function cleanCounters(value: unknown): ActivityCounters {
  const source = value && typeof value === 'object' ? value as Partial<ActivityCounters> : {};
  const clean = (n: unknown) => typeof n === 'number' && Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
  return {
    battlesWon: clean(source.battlesWon),
    cardsPlayed: clean(source.cardsPlayed),
    nodesExplored: clean(source.nodesExplored),
    eliteDefeats: clean(source.eliteDefeats),
    bossDefeats: clean(source.bossDefeats),
  };
}

function baseProgress(date = localDateKey()): DailyProgress {
  return { date, daily: zeroCounters(), lifetime: zeroCounters(), claimedMissionIds: [] };
}

function writeProgress(progress: DailyProgress): void {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { /* Continue for private browsing. */ }
}

export function loadDailyProgress(): DailyProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return baseProgress();
    const parsed = JSON.parse(raw) as Partial<DailyProgress>;
    const today = localDateKey();
    const lifetime = cleanCounters(parsed.lifetime);
    if (parsed.date !== today) return { ...baseProgress(today), lifetime };
    return {
      date: today,
      daily: cleanCounters(parsed.daily),
      lifetime,
      claimedMissionIds: Array.isArray(parsed.claimedMissionIds)
        ? parsed.claimedMissionIds.filter((id): id is string => typeof id === 'string')
        : [],
    };
  } catch {
    return baseProgress();
  }
}

export function recordDailyActivity(metric: DailyMetric, amount = 1): DailyProgress {
  const current = loadDailyProgress();
  const increment = Math.max(0, Math.floor(amount));
  const next: DailyProgress = {
    ...current,
    daily: { ...current.daily, [metric]: current.daily[metric] + increment },
    lifetime: { ...current.lifetime, [metric]: current.lifetime[metric] + increment },
  };
  writeProgress(next);
  return next;
}

export function claimDailyMission(missionId: string): { progress: DailyProgress; reward: number } {
  const progress = loadDailyProgress();
  const mission = DAILY_MISSIONS.find(item => item.id === missionId);
  if (!mission || progress.claimedMissionIds.includes(missionId) || progress.daily[mission.metric] < mission.target) {
    return { progress, reward: 0 };
  }
  const next = { ...progress, claimedMissionIds: [...progress.claimedMissionIds, missionId] };
  writeProgress(next);
  return { progress: next, reward: mission.reward };
}
