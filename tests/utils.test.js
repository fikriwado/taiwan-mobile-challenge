import { formatPrice } from '../src/utils/format'
import { findItem, calcQuantity, calcTotal } from '../src/utils/cart'
import { filterByKeyword } from '../src/utils/search'

const items = [
  { product: { id: 1, price: 100 }, quantity: 2 },
  { product: { id: 2, price: 250 }, quantity: 1 },
]

describe('formatPrice', () => {
  it('adds currency and thousand separator', () => {
    expect(formatPrice(0)).toBe('NT$ 0')
    expect(formatPrice(8999)).toBe('NT$ 8,999')
  })
})

describe('cart helpers', () => {
  it('findItem returns the item or undefined', () => {
    expect(findItem(items, 2).quantity).toBe(1)
    expect(findItem(items, 99)).toBeUndefined()
  })
  it('calcQuantity and calcTotal sum all items', () => {
    expect(calcQuantity(items)).toBe(3)
    expect(calcTotal(items)).toBe(450)
  })
  it('returns 0 for an empty list', () => {
    expect(calcQuantity([])).toBe(0)
    expect(calcTotal([])).toBe(0)
  })
})

describe('filterByKeyword', () => {
  const list = [{ name: 'Mouse' }, { name: 'USB' }, { name: '無線滑鼠' }]
  it('matches case-insensitively and trims spaces', () => {
    expect(filterByKeyword(list, ' usb ')).toEqual([{ name: 'USB' }])
  })
  it('returns all for empty keyword and none for no match', () => {
    expect(filterByKeyword(list, '')).toHaveLength(3)
    expect(filterByKeyword(list, 'zzz')).toEqual([])
  })
})
