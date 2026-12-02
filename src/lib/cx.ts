/** Class names from a list, dropping the falsy ones. */
export const cx = (...names: unknown[]) => names.filter(Boolean).join(' ');
