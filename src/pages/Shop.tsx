import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import ProductCard from '@/components/shop/ProductCard';
import { PRODUCTS } from '@/lib/data';

const PRICE_RANGES = [
  { label: 'Under Rs. 3,000', min: 0, max: 3000 },
  { label: 'Rs. 3,000 – 5,000', min: 3000, max: 5000 },
  { label: 'Rs. 5,000 – 8,000', min: 5000, max: 8000 },
  { label: 'Rs. 8,000 – 12,000', min: 8000, max: 12000 },
  { label: 'Above Rs. 12,000', min: 12000, max: 999999 },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size', 'Unstitched'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A–Z' },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [gender, setGender] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number | null>(null);
  const [sizes, setSizes] = useState<string[]>([]);
  const [sort, setSort] = useState('newest');
  const [showNewOnly, setShowNewOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  const filtered = useMemo(() => {
    let result = [...PRODUCTS];
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
    if (gender.length) result = result.filter(p => gender.includes(p.gender));
    if (priceRange !== null) {
      const range = PRICE_RANGES[priceRange];
      result = result.filter(p => p.price >= range.min && p.price < range.max);
    }
    if (sizes.length) result = result.filter(p => p.sizes.some(s => sizes.includes(s)));
    if (showNewOnly) result = result.filter(p => p.tags.includes('New Arrival'));

    switch (sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return result;
  }, [search, gender, priceRange, sizes, sort, showNewOnly]);

  const toggleArray = (arr: string[], val: string) => arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val];

  const activeFilters = gender.length + (priceRange !== null ? 1 : 0) + sizes.length + (showNewOnly ? 1 : 0);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-[-0.03em]">Shop All</h1>
            <p className="text-sm text-muted-foreground mt-1">{filtered.length} products</p>
          </div>
          <div className="flex gap-3 items-center w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full h-10 pl-10 pr-4 rounded-lg bg-secondary text-sm outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="h-10 px-3 rounded-lg bg-secondary text-sm outline-none hidden md:block"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="h-10 px-4 rounded-lg bg-secondary text-sm font-medium flex items-center gap-2 md:hidden"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters {activeFilters > 0 && `(${activeFilters})`}
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar filters */}
          <aside className={`${filtersOpen ? 'fixed inset-0 z-50 bg-card p-6 overflow-auto' : 'hidden'} md:block md:relative md:w-56 md:flex-shrink-0`}>
            <div className="flex items-center justify-between md:hidden mb-6">
              <h3 className="font-semibold">Filters</h3>
              <button onClick={() => setFiltersOpen(false)}><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Gender</h4>
                {['men', 'women'].map(g => (
                  <label key={g} className="flex items-center gap-2 py-1 text-sm cursor-pointer">
                    <input type="checkbox" checked={gender.includes(g)} onChange={() => setGender(toggleArray(gender, g))} className="rounded border-border accent-primary" />
                    <span className="capitalize">{g}</span>
                  </label>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Price Range</h4>
                {PRICE_RANGES.map((r, i) => (
                  <label key={i} className="flex items-center gap-2 py-1 text-sm cursor-pointer">
                    <input type="radio" name="price" checked={priceRange === i} onChange={() => setPriceRange(priceRange === i ? null : i)} className="accent-primary" />
                    {r.label}
                  </label>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map(s => (
                    <button
                      key={s}
                      onClick={() => setSizes(toggleArray(sizes, s))}
                      className={`px-3 py-1.5 text-xs rounded-md border transition-colors ${sizes.includes(s) ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-foreground/30'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" checked={showNewOnly} onChange={() => setShowNewOnly(!showNewOnly)} className="rounded border-border accent-primary" />
                New Arrivals Only
              </label>

              {activeFilters > 0 && (
                <button
                  onClick={() => { setGender([]); setPriceRange(null); setSizes([]); setShowNewOnly(false); }}
                  className="text-sm text-primary hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>

            <div className="md:hidden mt-6">
              <button onClick={() => setFiltersOpen(false)} className="w-full h-11 bg-primary text-primary-foreground rounded-lg font-medium">
                Show {filtered.length} results
              </button>
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-lg text-muted-foreground">No products match your filters.</p>
                <button onClick={() => { setSearch(''); setGender([]); setPriceRange(null); setSizes([]); setShowNewOnly(false); }} className="mt-4 text-sm text-primary hover:underline">Clear all filters</button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {filtered.slice(0, visibleCount).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                </div>
                {visibleCount < filtered.length && (
                  <div className="text-center mt-10">
                    <button
                      onClick={() => setVisibleCount(v => v + 12)}
                      className="h-11 px-8 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors"
                    >
                      Load More ({filtered.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
