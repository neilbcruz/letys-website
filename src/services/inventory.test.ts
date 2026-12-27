import { describe, it, expect, vi, afterEach } from 'vitest';
import { fetchInventorySnapshot, getStoreItems, getStockStatus, getDiscountPercentage } from './inventory';

describe('getStockStatus', () => {
  it.each([0, -1])('returns out-of-stock when qty is %s', qty => {
    const result = getStockStatus({ qty, min: 5 });
    expect(result).toEqual({
      status: 'out-of-stock',
      label: 'Out of Stock',
      color: 'text-status-error-fg bg-status-error-bg-muted',
    });
  });

  it('returns low-stock when qty equals min threshold', () => {
    const result = getStockStatus({ qty: 5, min: 5 });
    expect(result.status).toBe('low-stock');
    expect(result.label).toBe('Low Stock (5 left)');
  });

  it('returns low-stock when qty is below min threshold', () => {
    const result = getStockStatus({ qty: 1, min: 5 });
    expect(result.status).toBe('low-stock');
    expect(result.label).toBe('Low Stock (1 left)');
  });

  it('returns in-stock when qty is above min threshold', () => {
    const result = getStockStatus({ qty: 15, min: 5 });
    expect(result.status).toBe('in-stock');
    expect(result.label).toBe('In Stock (15)');
  });

  it('returns in-stock when min is 0 and qty is positive', () => {
    const result = getStockStatus({ qty: 1, min: 0 });
    expect(result.status).toBe('in-stock');
  });

  it('returns correct color classes for each status', () => {
    expect(getStockStatus({ qty: 0, min: 5 }).color).toBe('text-status-error-fg bg-status-error-bg-muted');
    expect(getStockStatus({ qty: 3, min: 5 }).color).toBe('text-status-warning-fg bg-status-warning-bg-muted');
    expect(getStockStatus({ qty: 10, min: 5 }).color).toBe('text-status-success-fg bg-status-success-bg');
  });
});

describe('getDiscountPercentage', () => {
  it('calculates standard discount percentage', () => {
    expect(getDiscountPercentage(500, 350)).toBe(30);
  });

  it('returns 0 when prices are equal', () => {
    expect(getDiscountPercentage(200, 200)).toBe(0);
  });

  it('returns 0 when original price is 0 (guard clause)', () => {
    expect(getDiscountPercentage(0, 100)).toBe(0);
  });

  it('rounds to nearest whole number', () => {
    expect(getDiscountPercentage(100, 67)).toBe(33);
    expect(getDiscountPercentage(99, 50)).toBe(49);
  });

  it('returns 100 for free item with positive original price', () => {
    expect(getDiscountPercentage(100, 0)).toBe(100);
  });
});

const FROZEN = { name: 'Frozen Buko Pie', category: 'Main Products', qty: 12, unitPrice: 280 };
const FEED = {
  stores: [
    {
      id: 'main',
      kaheroStoreId: 'legacy-main',
      isOpen: false,
      products: [
        FROZEN,
        { name: 'Brownies', category: 'Baked Goods', qty: 0, unitPrice: 185 },
        { name: 'Revel Bars', category: 'Baked Goods', qty: 10, unitPrice: 185 },
        { name: 'Bag', category: 'Miscellaneous', qty: 10, unitPrice: 1 },
      ],
    },
    { id: 'shell', isOpen: true, products: [FROZEN] },
    { id: 'pansol', products: [FROZEN] },
    { id: 'empty', products: [] },
  ],
};

const mainParams = { storeName: 'main', pageNumber: 1, pageSize: 50 };

function mockFeed(body: unknown = FEED) {
  const fetchMock = vi.fn(async () => Response.json(body));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('inventory snapshot', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('reads all branches once and keeps branch stock and open status separate', async () => {
    const fetchMock = mockFeed();
    const snapshot = await fetchInventorySnapshot();
    const main = getStoreItems(snapshot, mainParams);
    const shell = getStoreItems(snapshot, { ...mainParams, storeName: 'shell' });
    const pansol = getStoreItems(snapshot, { ...mainParams, storeName: 'pansol' });
    const empty = getStoreItems(snapshot, { ...mainParams, storeName: 'empty' });
    const missing = getStoreItems(snapshot, { ...mainParams, storeName: 'legacy-main' });

    expect(fetchMock).toHaveBeenCalledExactlyOnceWith(expect.stringContaining('/api/inventory/availability'), { cache: 'no-store' });
    expect(main).toMatchObject({ storeOpen: false, storeReported: true });
    expect(main.items).toMatchObject([
      { name: 'Frozen Buko Pie', price: 280, originalPrice: 280, discount: 0, stockDetails: { qty: 12, min: 5 } },
      { name: 'Brownies', stockDetails: { qty: 0, min: 5 } },
    ]);
    expect(shell).toMatchObject({ storeOpen: true, storeReported: true, items: [{ name: 'Frozen Buko Pie' }] });
    expect(pansol).toEqual({ items: [], storeOpen: null, storeReported: true });
    expect(empty).toEqual({ items: [], storeOpen: null, storeReported: true });
    expect(missing).toEqual({ items: [], storeOpen: null, storeReported: false });
  });

  it('filters a reported branch locally by category and item name', async () => {
    mockFeed();
    const snapshot = await fetchInventorySnapshot();

    expect(getStoreItems(snapshot, { ...mainParams, category: 'baked', itemName: 'BROWNIE' }).items.map(item => item.name))
      .toEqual(['Brownies']);
    expect(getStoreItems(snapshot, { ...mainParams, category: 'main', itemName: 'BROWNIE' }))
      .toEqual({ items: [], storeReported: true, storeOpen: false });
  });

  it('rejects a failed request instead of returning an empty snapshot', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(null, { status: 500 })));
    await expect(fetchInventorySnapshot()).rejects.toThrow('500');
  });

  it.each([
    null,
    { stores: [{ id: 'main' }] },
    { stores: [{ id: 'main', isOpen: 'false', products: [] }] },
    { stores: [{ id: 'main', products: [{ ...FROZEN, qty: null }] }] },
    { stores: [{ id: 'main', products: [{ name: 'Frozen Buko Pie', category: 'Main Products', unitPrice: 280 }] }] },
  ])('rejects a malformed snapshot: %j', async body => {
    mockFeed(body);
    await expect(fetchInventorySnapshot()).rejects.toThrow('invalid snapshot');
  });
});
