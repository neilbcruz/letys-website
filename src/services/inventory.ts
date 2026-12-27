import { isCustomerVisibleItem } from '@/data/products';

const DEFAULT_MIN_STOCK = 5;
const INVENTORY_API_URL = import.meta.env.VITE_LETYS_OPS_API_URL
  || 'https://letys-ops.letys.workers.dev';

interface FeedProduct {
  name: string;
  category: string;
  qty: number;
  unitPrice: number;
}

interface FeedStore {
  id: string;
  isOpen?: boolean;
  products: FeedProduct[];
}

export interface InventorySnapshot {
  stores: Array<{ id: string; storeOpen: boolean | null; items: StoreItem[] }>;
}
export interface StockDetails {
  qty: number;
  min: number;
}

export interface StoreItem {
  name: string;
  category: string;
  categoryId: string;
  price: number;
  originalPrice: number;
  minPrice: number;
  maxPrice: number;
  discount: number;
  isParentItem: boolean;
  itemId: string;
  discountUnit: string;
  discountName: string;
  imagePath: string;
  color: string | null;
  options: string[];
  modifiers: string[];
  symbol: string;
  allowNegativeStock: boolean;
  stockDetails: StockDetails;
  description: string | null;
}

export interface QueryParams {
  storeName: string;
  pageNumber: number;
  pageSize: number;
  category?: string;
  itemName?: string;
}

export interface GetStoreItemsResult {
  items: StoreItem[];
  storeOpen: boolean | null;
  storeReported: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isFeedProduct(value: unknown): value is FeedProduct {
  return isRecord(value)
    && typeof value.name === 'string' && typeof value.category === 'string'
    && typeof value.qty === 'number' && Number.isFinite(value.qty)
    && typeof value.unitPrice === 'number' && Number.isFinite(value.unitPrice);
}

function isFeedStore(value: unknown): value is FeedStore {
  return isRecord(value) && typeof value.id === 'string'
    && (value.isOpen === undefined || typeof value.isOpen === 'boolean')
    && Array.isArray(value.products) && value.products.every(isFeedProduct);
}

export async function fetchInventorySnapshot(): Promise<InventorySnapshot> {
  const base = INVENTORY_API_URL.replace(/\/+$/, '');
  const response = await fetch(`${base}/api/inventory/availability`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Inventory request failed (${response.status}).`);
  }

  const feed: unknown = await response.json();
  if (!isRecord(feed) || !Array.isArray(feed.stores) || !feed.stores.every(isFeedStore)) {
    throw new Error('The inventory service returned an invalid snapshot.');
  }

  return {
    stores: feed.stores.map(store => ({
      id: store.id,
      storeOpen: store.isOpen ?? null,
      items: store.products.filter(product => isCustomerVisibleItem(store.id, product)).map(toStoreItem),
    })),
  };
}

function toStoreItem(product: FeedProduct): StoreItem {
  return {
    name: product.name,
    category: product.category,
    price: product.unitPrice,
    originalPrice: product.unitPrice,
    discount: 0,
    stockDetails: { qty: product.qty, min: DEFAULT_MIN_STOCK },
    categoryId: '',
    minPrice: 0,
    maxPrice: 0,
    isParentItem: false,
    itemId: '',
    discountUnit: '',
    discountName: '',
    imagePath: '',
    color: null,
    options: [],
    modifiers: [],
    symbol: '',
    allowNegativeStock: false,
    description: null,
  };
}

export function getStoreItems(
  snapshot: InventorySnapshot | undefined,
  { storeName, category = '', itemName = '' }: QueryParams,
): GetStoreItemsResult {
  const store = snapshot?.stores.find(store => store.id === storeName);
  const categoryLower = category.toLowerCase();
  const itemNameLower = itemName.toLowerCase();
  const items = store?.items ?? [];

  return {
    items: category || itemName ? items.filter(item =>
      item.category.toLowerCase().includes(categoryLower) && item.name.toLowerCase().includes(itemNameLower)
    ) : items,
    storeOpen: store?.storeOpen ?? null,
    storeReported: store !== undefined,
  };
}
/**
 * Determines stock status for display purposes
 *
 * Calculates stock status based on quantity and minimum threshold.
 * Returns appropriate styling and label for UI display.
 *
 * @param stockDetails - Object containing quantity and minimum threshold
 * @param stockDetails.qty - Current quantity in stock
 * @param stockDetails.min - Minimum quantity threshold for low stock warning
 * @returns Object containing status type, display label, and Tailwind color classes
 *
 * @example
 * ```typescript
 * const status = getStockStatus({ qty: 15, min: 5 });
 * // Returns: { status: 'in-stock', label: 'In Stock (15)', color: 'text-status-success-fg bg-status-success-bg' }
 *
 * const lowStock = getStockStatus({ qty: 3, min: 5 });
 * // Returns: { status: 'low-stock', label: 'Low Stock (3 left)', color: 'text-status-warning-fg bg-status-warning-bg-muted' }
 *
 * const outOfStock = getStockStatus({ qty: 0, min: 5 });
 * // Returns: { status: 'out-of-stock', label: 'Out of Stock', color: 'text-status-error-fg bg-status-error-bg-muted' }
 * ```
 */
export function getStockStatus(stockDetails: StockDetails): {
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
  label: string;
  color: string;
} {
  const { qty, min } = stockDetails;

  if (qty <= 0) {
    return {
      status: 'out-of-stock',
      label: 'Out of Stock',
      color: 'text-status-error-fg bg-status-error-bg-muted',
    };
  }

  if (qty <= min) {
    return {
      status: 'low-stock',
      label: `Low Stock (${qty} left)`,
      color: 'text-status-warning-fg bg-status-warning-bg-muted',
    };
  }

  return {
    status: 'in-stock',
    label: `In Stock (${qty})`,
    color: 'text-status-success-fg bg-status-success-bg',
  };
}

/**
 * Formats a price value in Philippine Pesos for display
 *
 * @param price - The numeric price value to format
 * @returns Formatted price string with peso symbol and 2 decimal places
 *
 * @example
 * ```typescript
 * formatPrice(350);      // Returns: "₱350.00"
 * formatPrice(99.5);     // Returns: "₱99.50"
 * formatPrice(1000);     // Returns: "₱1000.00"
 * ```
 */
export function formatPrice(price: number): string {
  return `₱${price.toFixed(2)}`;
}

/**
 * Calculates discount percentage from original and current price
 *
 * @param originalPrice - Original price before discount
 * @param price - Current price after discount
 * @returns Discount percentage rounded to nearest whole number
 *
 * @example
 * ```typescript
 * getDiscountPercentage(500, 350);  // Returns: 30 (30% off)
 * getDiscountPercentage(100, 80);   // Returns: 20 (20% off)
 * getDiscountPercentage(200, 200);  // Returns: 0 (no discount)
 * ```
 */
export function getDiscountPercentage(originalPrice: number, price: number): number {
  if (originalPrice === 0) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
