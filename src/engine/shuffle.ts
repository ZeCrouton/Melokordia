/** Mélange une copie du tableau. Avec `notIdentity`, le résultat n'est jamais dans l'ordre d'origine. */
export function shuffled<T>(arr: T[], notIdentity = false): T[] {
  const out = [...arr]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  if (notIdentity && out.length > 1 && out.every((x, i) => x === arr[i])) out.push(out.shift() as T)
  return out
}
