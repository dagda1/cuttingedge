const range = 2 ** 32;

export function random(): number {
  const [value] = crypto.getRandomValues(new Uint32Array(1));

  return value / range;
}
