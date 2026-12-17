import { useEffect, useState } from "react";
import { ShoppingBasket, Leaf, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import type { Product } from "../types";

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() =>
        setError("Unable to load products. Please try again.")
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF9ED]">

      {/* PAGE HERO */}
      <section className="border-b border-[#E8DCC4] bg-[#F5EBD7]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DCCBAA] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#166534]">
                <Leaf size={15} />
                Everyday essentials
              </span>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl md:text-5xl">
                Shop Your
                <span className="text-[#166534]"> Daily Needs.</span>
              </h1>

              <p className="mt-4 max-w-xl leading-7 text-[#647067]">
                Discover fresh groceries, household essentials and
                everything you need for your everyday routine.
              </p>
            </div>

            <div className="hidden h-28 w-28 items-center justify-center rounded-3xl bg-[#166534] text-[#F9C66B] shadow-lg shadow-green-900/15 md:flex">
              <ShoppingBasket size={55} strokeWidth={1.5} />
            </div>

          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B7791F]">
              Explore our collection
            </span>

            <h2 className="mt-2 text-2xl font-extrabold text-[#1F2937] sm:text-3xl">
              Our Products
            </h2>

            <p className="mt-2 text-sm text-[#647067]">
              Find your everyday favourites at DayBasket.
            </p>
          </div>

          {!loading && !error && products.length > 0 && (
            <span className="rounded-full border border-[#E8DCC4] bg-white px-4 py-2 text-sm font-semibold text-[#166534]">
              {products.length} products
            </span>
          )}
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-[#EAE2D3] bg-white"
              >
                <div className="h-52 animate-pulse bg-[#EEE9DE]" />
                <div className="space-y-3 p-5">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-[#EEE9DE]" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-[#EEE9DE]" />
                  <div className="h-9 w-full animate-pulse rounded-lg bg-[#EEE9DE]" />
                </div>
              </div>
            ))}
          </div>

        ) : error ? (

          /* ERROR */
          <div className="mt-10 rounded-2xl border border-red-200 bg-white px-6 py-16 text-center">
            <p className="text-lg font-bold text-[#1F2937]">
              Something went wrong
            </p>
            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-[#166534] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#14532D]"
            >
              Try Again
            </button>
          </div>

        ) : products.length === 0 ? (

          /* EMPTY STATE */
          <div className="mt-10 rounded-2xl border border-[#EAE2D3] bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E8F2DF] text-[#166534]">
              <ShoppingBasket size={38} />
            </div>

            <h3 className="mt-6 text-xl font-bold text-[#1F2937]">
              No products available yet
            </h3>

            <p className="mt-2 text-sm text-[#647067]">
              We're preparing our collection. Please check back soon.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#166534] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#14532D]"
            >
              Back to Home
              <ArrowRight size={17} />
            </Link>
          </div>

        ) : (

          /* PRODUCT GRID */
          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </section>
    </div>
  );
};

export default Products;