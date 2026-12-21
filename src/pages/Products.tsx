import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ShoppingBasket,
  Leaf,
  Search,
  SlidersHorizontal,
  ArrowRight,
  X,
  PackageSearch,
  ChevronDown,
  RefreshCw,
  Wifi,
} from "lucide-react";

import ProductCard from "../components/ProductCard";
import { getCategories, getProducts } from "../services/productService";
import type { Category, Product } from "../types";

type SortOption = "featured" | "price-low" | "price-high" | "name";

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [slowLoading, setSlowLoading] = useState(false);
  const [error, setError] = useState("");
  const [categoryWarning, setCategoryWarning] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "all";
  const urlSearch = searchParams.get("search") || "";

  const [search, setSearch] = useState(urlSearch);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  useEffect(() => {
    setSearch(urlSearch);
  }, [urlSearch]);

  // Show a helpful message if the backend takes time to wake up.
  useEffect(() => {
    if (!loading) {
      setSlowLoading(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setSlowLoading(true);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [loading]);

  // Load products and categories independently.
  useEffect(() => {
    let active = true;

    const loadStoreData = async () => {
      setLoading(true);
      setError("");
      setCategoryWarning("");

      const [productResult, categoryResult] = await Promise.allSettled([
        getProducts(),
        getCategories(),
      ]);

      if (!active) return;

      if (productResult.status === "fulfilled") {
        setProducts(productResult.value);
      } else {
        console.error(
          "Unable to load DayBasket products:",
          productResult.reason
        );

        setProducts([]);
        setError(
          "We couldn't connect to our store right now. Please wait a moment and try again."
        );
      }

      if (categoryResult.status === "fulfilled") {
        setCategories(
          categoryResult.value.filter((category) => category.isActive)
        );
      } else {
        console.error(
          "Unable to load DayBasket categories:",
          categoryResult.reason
        );

        setCategories([]);

        if (productResult.status === "fulfilled") {
          setCategoryWarning(
            "Products are available, but categories could not be loaded. You can still browse all products."
          );
        }
      }

      setLoading(false);
    };

    loadStoreData();

    return () => {
      active = false;
    };
  }, [retryKey]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    let result = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.categoryId.toString() === selectedCategory;

      const searchableText = [
        product.name,
        product.brand || "",
        product.categoryName || "",
        product.description || "",
        product.unit || "",
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      return matchesCategory && matchesSearch;
    });

    switch (sortBy) {
      case "price-low":
        result = [...result].sort(
          (a, b) => Number(a.finalPrice) - Number(b.finalPrice)
        );
        break;

      case "price-high":
        result = [...result].sort(
          (a, b) => Number(b.finalPrice) - Number(a.finalPrice)
        );
        break;

      case "name":
        result = [...result].sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      default:
        break;
    }

    return result;
  }, [products, selectedCategory, search, sortBy]);

  const handleCategoryChange = (categoryId: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (categoryId === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", categoryId);
    }

    setSearchParams(nextParams);
  };

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextParams = new URLSearchParams(searchParams);
    const query = search.trim();

    if (query) {
      nextParams.set("search", query);
    } else {
      nextParams.delete("search");
    }

    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    setSearch("");
    setSortBy("featured");
    setSearchParams({});
  };

  const handleRetry = () => {
    setRetryKey((current) => current + 1);
  };

  const hasActiveFilters =
    selectedCategory !== "all" || search.trim().length > 0;

  const selectedCategoryName =
    categories.find(
      (category) => category.id.toString() === selectedCategory
    )?.name || "All Products";

  return (
    <main className="min-h-screen bg-[#FFF9ED]">
      {/* PAGE HERO */}
      <section className="relative overflow-hidden border-b border-[#E8DCC4] bg-[#F5EBD7]">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#F9C66B]/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-12 sm:px-8 md:py-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCCBAA] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#166534]">
              <Leaf size={15} />
              Your everyday marketplace
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl md:text-5xl">
              Everything you need,
              <span className="block text-[#166534]">
                all in one basket.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#647067] sm:text-base">
              Explore fresh groceries, meat, seafood, bakery products,
              household supplies and everyday essentials at DayBasket.
            </p>
          </div>

          <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-[#166534] text-[#F9C66B] shadow-lg shadow-green-900/15 md:flex">
            <ShoppingBasket size={55} strokeWidth={1.5} />
          </div>
        </div>
      </section>

      {/* MAIN PRODUCTS */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-14">
        {/* SECTION HEADING */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#B7791F]">
              Discover DayBasket
            </span>

            <h2 className="mt-2 text-2xl font-extrabold text-[#1F2937] sm:text-3xl">
              Shop everyday essentials
            </h2>

            <p className="mt-2 text-sm text-[#647067]">
              Browse products from your favourite categories.
            </p>
          </div>

          {!loading && !error && (
            <span className="rounded-full border border-[#E8DCC4] bg-white px-4 py-2 text-sm font-bold text-[#166534]">
              {filteredProducts.length} products
            </span>
          )}
        </div>

        {/* SEARCH AND SORT */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#E8DFC9] bg-white p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <form
            onSubmit={handleSearch}
            className="flex min-w-0 flex-1 items-center rounded-xl border border-[#E8DCC4] bg-[#FFFDF7] px-4 py-3 transition focus-within:border-[#166534] focus-within:ring-2 focus-within:ring-[#166534]/10"
          >
            <Search size={19} className="shrink-0 text-[#788278]" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products, brands or categories..."
              className="ml-3 w-full bg-transparent text-sm text-[#1F2937] outline-none placeholder:text-[#9AA197]"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="rounded-full p-1 text-[#788278] hover:bg-[#F5EBD7]"
              >
                <X size={16} />
              </button>
            )}

            <button
              type="submit"
              className="ml-3 hidden rounded-lg bg-[#166534] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#14532D] sm:block"
            >
              Search
            </button>
          </form>

          <div className="flex items-center gap-3 lg:w-64 lg:shrink-0">
            <SlidersHorizontal
              size={18}
              className="shrink-0 text-[#166534]"
            />

            <div className="relative flex-1">
              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                className="w-full appearance-none rounded-xl border border-[#E8DCC4] bg-[#FFFDF7] px-4 py-3 pr-10 text-sm font-semibold text-[#37443A] outline-none transition focus:border-[#166534]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>

              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#647067]"
              />
            </div>
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        {!loading && !error && categories.length > 0 && (
          <div className="mt-9">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#1F2937]">
                  Browse categories
                </h3>
                <p className="mt-1 text-xs text-[#788278]">
                  Choose a category to explore its products.
                </p>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#A64B28] transition hover:text-[#166534]"
                >
                  <X size={14} />
                  Clear filters
                </button>
              )}
            </div>

            <div className="flex gap-2 overflow-x-auto pb-3">
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-bold transition ${
                  selectedCategory === "all"
                    ? "border-[#166534] bg-[#166534] text-white shadow-sm"
                    : "border-[#E8DCC4] bg-white text-[#526052] hover:border-[#166534] hover:text-[#166534]"
                }`}
              >
                All Products
              </button>

              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    handleCategoryChange(category.id.toString())
                  }
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                    selectedCategory === category.id.toString()
                      ? "border-[#166534] bg-[#166534] text-white shadow-sm"
                      : "border-[#E8DCC4] bg-white text-[#526052] hover:border-[#166534] hover:text-[#166534]"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* CATEGORY WARNING */}
        {!loading && !error && categoryWarning && (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {categoryWarning}
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="mt-9">
            {slowLoading && (
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#E8DCC4] bg-white p-4">
                <Wifi
                  size={21}
                  className="mt-0.5 shrink-0 text-[#166534]"
                />
                <div>
                  <p className="font-semibold text-[#166534]">
                    Waking up our store...
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#647067]">
                    Our store is taking a little longer to respond. Please
                    wait while we connect you.
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-[#EAE2D3] bg-white"
                >
                  <div className="aspect-[4/3] animate-pulse bg-[#EEE9DE]" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-[#EEE9DE]" />
                    <div className="h-4 w-3/4 animate-pulse rounded bg-[#EEE9DE]" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-[#EEE9DE]" />
                    <div className="h-10 w-full animate-pulse rounded-xl bg-[#EEE9DE]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : error ? (
          /* ERROR */
          <div className="mt-10 rounded-2xl border border-red-200 bg-white px-6 py-16 text-center">
            <PackageSearch
              size={42}
              className="mx-auto text-red-400"
            />

            <h3 className="mt-5 text-lg font-bold text-[#1F2937]">
              Our store is temporarily unavailable
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-red-600">
              {error}
            </p>

            <p className="mt-2 text-xs text-[#788278]">
              Your account and cart are not affected by this issue.
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#166534] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#14532D]"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          /* EMPTY STATE */
          <div className="mt-9 rounded-2xl border border-[#E8DFC9] bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E8F2DF] text-[#166534]">
              <PackageSearch size={38} />
            </div>

            <h3 className="mt-6 text-xl font-extrabold text-[#1F2937]">
              {products.length === 0
                ? "No products available yet"
                : "No matching products found"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#647067]">
              {products.length === 0
                ? "We're preparing our collection. Please check back soon."
                : `We couldn't find products in ${selectedCategoryName} matching your search. Try another category or clear your filters.`}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#166534] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#14532D]"
              >
                <X size={16} />
                Clear filters
              </button>
            )}

            {!hasActiveFilters && products.length === 0 && (
              <Link
                to="/"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#166534] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#14532D]"
              >
                Back to Home
                <ArrowRight size={17} />
              </Link>
            )}
          </div>
        ) : (
          /* PRODUCT GRID */
          <>
            <div className="mt-9 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DCC4] pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#1F2937]">
                  {selectedCategoryName}
                </h3>
                <p className="mt-1 text-xs text-[#788278]">
                  Showing {filteredProducts.length} matching products
                </p>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-bold text-[#166534] hover:underline"
                >
                  View all products
                </button>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
};

export default Products;