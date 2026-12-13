// Različica strani (A ali B), določena ob gradnji z VITE_VARIANT. Brez nastavitve je to izvirna stran (A).
export const VARIANT: 'a' | 'b' = import.meta.env.VITE_VARIANT === 'b' ? 'b' : 'a'
