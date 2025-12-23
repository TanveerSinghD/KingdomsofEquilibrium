export const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const roundTo = (value: number, precision = 2) => {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
};

export const boundedAdd = (value: number, delta: number, min: number, max: number) =>
  clamp(value + delta, min, max);
