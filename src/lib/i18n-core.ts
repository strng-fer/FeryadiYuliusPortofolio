// Language primitives shared by data files (server-safe, no React state).

export const LANGS = ['en', 'id'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';
export const LANG_STORAGE_KEY = 'lang';

/** A value written in both languages. */
export type L<T = string> = { en: T; id: T };

/** Shorthand for writing a bilingual string: l('English', 'Indonesia'). */
export const l = <T = string>(en: T, id: T): L<T> => ({ en, id });

export const isLang = (v: unknown): v is Lang => v === 'en' || v === 'id';

/** Type of `T` after every L<...> inside it is replaced by one language. */
export type Resolve<T> = T extends L<infer U>
  ? U
  : T extends (...args: never[]) => unknown
  ? T
  : T extends { readonly $$typeof: symbol }
  ? T // React components (lucide icons are forwardRef objects)
  : T extends readonly (infer E)[]
  ? Resolve<E>[]
  : T extends object
  ? { [K in keyof T]: Resolve<T[K]> }
  : T;

function isLocalized(v: object): v is L<unknown> {
  const keys = Object.keys(v);
  return keys.length === 2 && 'en' in v && 'id' in v;
}

/** Deep-resolve every L<...> in `value` to `lang`. Components and functions pass through untouched. */
export function resolveLang<T>(value: T, lang: Lang): Resolve<T> {
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      if ('$$typeof' in v) return v;
      if (Object.getPrototypeOf(v) !== Object.prototype) return v;
      if (isLocalized(v)) return walk(v[lang]);
      const out: Record<string, unknown> = {};
      for (const [k, val] of Object.entries(v)) out[k] = walk(val);
      return out;
    }
    return v;
  };
  return walk(value) as Resolve<T>;
}
