export interface RandomSeries {
  next: () => number;
  nextInt: (min: number, max: number) => number;
  pick: <T>(items: T[]) => T;
  currentSeed: () => number;
}

export const createRandom = (seed: number): RandomSeries => {
  let internalSeed = seed >>> 0;

  const next = () => {
    internalSeed += 0x6d2b79f5;
    let t = Math.imul(internalSeed ^ (internalSeed >>> 15), 1 | internalSeed);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const nextInt = (min: number, max: number) => Math.floor(next() * (max - min + 1)) + min;

  const pick = <T,>(items: T[]): T => {
    if (!items.length) {
      throw new Error("Cannot pick from an empty list");
    }

    return items[Math.floor(next() * items.length)];
  };

  return {
    next,
    nextInt,
    pick,
    currentSeed: () => internalSeed >>> 0,
  };
};
