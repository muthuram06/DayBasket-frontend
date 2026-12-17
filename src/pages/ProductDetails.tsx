import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  CalendarDays,
  ShoppingCart,
  ArrowLeft,
  PackageCheck,
  Leaf,
} from "lucide-react";

import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";
import type { Product } from "../types";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    setLoading(true);

    getProductById(Number(id))
      .then(setProduct)
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid animate-pulse gap-10 md:grid-cols-2">
          <div className="aspect-square rounded-3xl bg-[#F5EBD7]" />
          <div className="space-y-5 py-5">
            <div className="h-4 w-28 rounded bg-[#F5EBD7]" />
            <div className="h-9 w-3/4 rounded bg-[#F5EBD7]" />
            <div className="h-24 rounded bg-[#F5EBD7]" />
            <div className="h-9 w-32 rounded bg-[#F5EBD7]" />
            <div className="h-12 rounded-xl bg-[#F5EBD7]" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <PackageCheck size={44} className="mx-auto text-[#166534]" />
        <h1 className="mt-5 text-2xl font-bold text-[#1F2937]">
          Product not found
        </h1>
        <p className="mt-2 text-[#647067]">
          This product may no longer be available.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#166534] px-6 py-3 font-semibold text-white transition hover:bg-[#14532D]"
        >
          <ArrowLeft size={17} />
          Back to Products
        </Link>
      </div>
    );
  }

  const isAvailable = product.stockQuantity > 0;

  return (
    <div className="min-h-[60vh] bg-[#FFF9ED]">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-6 md:py-16">
        <Link
          to="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#166534] transition hover:text-[#14532D]"
        >
          <ArrowLeft size={17} />
          Back to Products
        </Link>

        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
          <div className="overflow-hidden rounded-3xl border border-[#E8DFC9] bg-white shadow-sm">
            <div className="aspect-square bg-[#F5EBD7]">
              <img
                src={
                  product.imageUrls?.[0] ||
                  "https://placehold.co/600x500?text=DayBasket"
                }
                alt={product.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/600x500?text=Product";
                }}
              />
            </div>
          </div>

          <div className="py-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F2DF] px-3 py-1.5 text-xs font-semibold text-[#166534]">
              <Leaf size={14} />
              {product.categoryName}
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-[#1F2937] md:text-4xl">
              {product.name}
            </h1>

            <p className="mt-3 text-sm text-[#647067]">
              {product.unit}
              {product.brand ? ` • ${product.brand}` : ""}
            </p>

            <div className="mt-7 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold text-[#166534]">
                ₹{Number(product.finalPrice).toFixed(2)}
              </span>

              {product.finalPrice < product.price && (
                <span className="text-lg text-gray-400 line-through">
                  ₹{Number(product.price).toFixed(2)}
                </span>
              )}
            </div>

            <div
              className={`mt-5 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium ${
                isAvailable
                  ? "bg-[#E8F2DF] text-[#166534]"
                  : "bg-red-50 text-red-700"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isAvailable ? "bg-[#166534]" : "bg-red-500"
                }`}
              />
              {isAvailable ? "Available in stock" : "Currently out of stock"}
            </div>

            {product.description && (
              <div className="mt-8 border-t border-[#E8DFC9] pt-6">
                <h2 className="font-semibold text-[#1F2937]">
                  Product Description
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#647067]">
                  {product.description}
                </p>
              </div>
            )}

            <div className="mt-8 space-y-3">
              <button
                disabled={!isAvailable}
                onClick={() => addToCart(product)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-8 py-3.5 font-semibold text-white transition hover:bg-[#14532D] disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                <ShoppingCart size={19} />
                Add to Cart
              </button>

              <button
                disabled={!isAvailable}
                onClick={() => navigate(`/subscribe/${product.id}`)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#166534] bg-white px-8 py-3.5 font-semibold text-[#166534] transition hover:bg-[#E8F2DF] disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
              >
                <CalendarDays size={19} />
                Subscribe to This Product
              </button>
            </div>

            <div className="mt-7 flex items-center gap-3 rounded-xl border border-[#E8DFC9] bg-white p-4">
              <PackageCheck className="shrink-0 text-[#166534]" size={23} />
              <p className="text-sm leading-6 text-[#647067]">
                Everyday essentials delivered to your doorstep with care.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;