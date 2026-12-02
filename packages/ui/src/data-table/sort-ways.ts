/** What a column holds, read from its values: it picks the words of its ways. */
export type SortKind = 'date' | 'number' | 'other'

// « 2026-12-02 » or « 2026-12-02T09:00:00.000Z »: what an API sends.
const isoDate = /^\d{4}-\d{2}-\d{2}/

/**
 * The kind of a column, from its first value that is not empty: a number,
 * a date (a `Date` or an ISO string), anything else. A text may follow its
 * own order (a pipeline's stages), so it never claims « A to Z ».
 */
export function sortKindOf(values: readonly unknown[]): SortKind {
  const value = values.find(
    (candidate) => candidate !== null && candidate !== undefined,
  )
  if (typeof value === 'number') {
    return 'number'
  }
  if (
    value instanceof Date ||
    (typeof value === 'string' && isoDate.test(value))
  ) {
    return 'date'
  }
  return 'other'
}
