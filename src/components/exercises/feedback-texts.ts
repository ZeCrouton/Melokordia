export const PRAISE = ['Exact.', 'Bien vu.', 'Juste.', 'Correct.']
export const TRY_AGAIN = ['Pas tout à fait.', 'Pas exactement.', 'Pas cette fois.']
export const praise = (n: number) => PRAISE[n % PRAISE.length]
export const tryAgain = (n: number) => TRY_AGAIN[n % TRY_AGAIN.length]
