const DAY_IN_MS = 24 * 60 * 60 * 1000;

let idCounter = 0;

export const normalizeStageName = (value: string): string => value.trim().replace(/\s+/g, " ");

export const normalizeLabels = (labels: string[]): string[] => {
  const dedupe = new Set<string>();

  for (const raw of labels) {
    const clean = raw.trim();
    if (!clean) {
      continue;
    }

    const key = clean.toLowerCase();
    if (!dedupe.has(key)) {
      dedupe.add(key);
    }
  }

  return Array.from(dedupe.values());
};

export const createId = (prefix: string): string => {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter.toString(36)}`;
};

export const todayIsoDate = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const normalizeDueDate = (value: string): string => {
  const candidate = new Date(value);
  if (Number.isNaN(candidate.getTime())) {
    return todayIsoDate();
  }

  return candidate.toISOString().slice(0, 10);
};

export const isOverdue = (dueDate: string): boolean => {
  const date = new Date(`${dueDate}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const today = new Date(`${todayIsoDate()}T00:00:00.000Z`);
  return today.getTime() - date.getTime() >= DAY_IN_MS;
};
