export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  programme?: string;
  placementDate?: string;
  createdAt: string;
}

export interface CompetencyProgress {
  userId: string;
  completedIds: string[];
  notes: Record<string, string>;
}

const USERS_KEY = "ncu_users";
const CURRENT_USER_KEY = "ncu_current_user";
const PROGRESS_KEY = "ncu_progress";
const WELCOMED_KEY = "ncu_welcomed";

export function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveUser(user: User): void {
  const users = getUsers();
  const existing = users.findIndex((u) => u.id === user.id);
  if (existing >= 0) {
    users[existing] = user;
  } else {
    users.push(user);
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByEmail(email: string): User | null {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export function getCurrentUser(): User | null {
  try {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

export function getProgress(userId: string): CompetencyProgress {
  try {
    const all: CompetencyProgress[] = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]");
    const found = all.find((p) => p.userId === userId);
    return found
      ? { ...found, notes: found.notes ?? {} }
      : { userId, completedIds: [], notes: {} };
  } catch {
    return { userId, completedIds: [], notes: {} };
  }
}

export function saveProgress(progress: CompetencyProgress): void {
  try {
    const all: CompetencyProgress[] = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "[]");
    const idx = all.findIndex((p) => p.userId === progress.userId);
    if (idx >= 0) {
      all[idx] = progress;
    } else {
      all.push(progress);
    }
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export function toggleCompetency(userId: string, competencyId: string): CompetencyProgress {
  const progress = getProgress(userId);
  const idx = progress.completedIds.indexOf(competencyId);
  if (idx >= 0) {
    progress.completedIds = progress.completedIds.filter((id) => id !== competencyId);
  } else {
    progress.completedIds = [...progress.completedIds, competencyId];
  }
  saveProgress(progress);
  return progress;
}

export function saveNote(userId: string, competencyId: string, note: string): CompetencyProgress {
  const progress = getProgress(userId);
  if (note.trim() === "") {
    const { [competencyId]: _removed, ...rest } = progress.notes;
    progress.notes = rest;
  } else {
    progress.notes = { ...progress.notes, [competencyId]: note };
  }
  saveProgress(progress);
  return progress;
}

const SCENARIO_SCORES_KEY = "ncu_scenario_scores";

export function getBestScenarioScore(userId: string): number | null {
  try {
    const all: Record<string, number> = JSON.parse(localStorage.getItem(SCENARIO_SCORES_KEY) || "{}");
    return all[userId] !== undefined ? all[userId] : null;
  } catch {
    return null;
  }
}

export function saveBestScenarioScore(userId: string, score: number): number {
  try {
    const all: Record<string, number> = JSON.parse(localStorage.getItem(SCENARIO_SCORES_KEY) || "{}");
    const prev = all[userId] ?? -1;
    if (score > prev) {
      all[userId] = score;
      localStorage.setItem(SCENARIO_SCORES_KEY, JSON.stringify(all));
    }
    return Math.max(score, prev);
  } catch {
    return score;
  }
}

export function hasBeenWelcomed(userId: string): boolean {
  try {
    const welcomed: string[] = JSON.parse(localStorage.getItem(WELCOMED_KEY) || "[]");
    return welcomed.includes(userId);
  } catch {
    return false;
  }
}

export function markWelcomed(userId: string): void {
  try {
    const welcomed: string[] = JSON.parse(localStorage.getItem(WELCOMED_KEY) || "[]");
    if (!welcomed.includes(userId)) {
      welcomed.push(userId);
      localStorage.setItem(WELCOMED_KEY, JSON.stringify(welcomed));
    }
  } catch {
    // ignore
  }
}
