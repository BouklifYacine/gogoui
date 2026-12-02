import { describe, expect, it } from 'vitest'

import { sortKindOf } from './sort-ways.ts'

describe('sortKindOf', () => {
  it('reads a date from an ISO string or a Date, past the empty values', () => {
    expect(sortKindOf([null, '2027-06-05'])).toBe('date')
    expect(sortKindOf(['2026-11-30T21:00:00.000Z'])).toBe('date')
    expect(sortKindOf([undefined, new Date()])).toBe('date')
  })

  it('reads a number', () => {
    expect(sortKindOf([null, 120])).toBe('number')
  })

  it('keeps any other column to its plain ways', () => {
    expect(sortKindOf(['QUALIFIED'])).toBe('other')
    expect(sortKindOf([null, null])).toBe('other')
    expect(sortKindOf([])).toBe('other')
  })
})
