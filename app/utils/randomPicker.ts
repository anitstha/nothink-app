export function pickRandom(options: string[]): string | null {
  if (!options || options.length === 0) {
    return null;
  }
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}
