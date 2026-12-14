import { setActivePinia, createPinia } from 'pinia'
import { useProductStore } from '../src/stores/products'

describe('products store', () => {
  let store
  beforeEach(async () => {
    setActivePinia(createPinia())
    store = useProductStore()
    await store.load(0)
  })

  it('loads products and clears the loading flag', () => {
    expect(store.loading).toBe(false)
    expect(store.items).toHaveLength(8)
  })

  it('filters by keyword', () => {
    store.keyword = '無線'
    expect(store.filtered.map((p) => p.name)).toEqual(['無線藍牙耳機', '無線滑鼠'])
  })

  it('is case-insensitive and ignores surrounding spaces', () => {
    store.keyword = '  usb '
    expect(store.filtered).toHaveLength(1)
  })

  it('returns everything for an empty keyword and nothing for no match', () => {
    store.keyword = ''
    expect(store.filtered).toHaveLength(8)
    store.keyword = 'zzz'
    expect(store.filtered).toHaveLength(0)
  })
})
