// Različica strani (A ali B), določena ob gradnji z VITE_VARIANT. Brez nastavitve je to izvirna stran (A).
export const VARIANT: 'a' | 'b' = import.meta.env.VITE_VARIANT === 'b' ? 'b' : 'a'

// Povezava do SUS vprašalnika (1ka): vsaka različica ima svojo anketo, da se podatki zbirajo ločeno.
export const SUS_URL = VARIANT === 'b' ? 'https://1ka.arnes.si/a/4a7e08e1' : 'https://1ka.arnes.si/a/0065225d'
