import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  CalendarDays,
  Check,
  Leaf,
  ArrowUpRight,
} from "lucide-react";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const { addToCart, items } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const image =
    product.imageUrls?.[0] ||
    "https://placehold.co/500x400?text=DayBasket";

  const discount =
    product.price > 0 && product.finalPrice < product.price
      ? Math.round(((product.price - product.finalPrice) / product.price) * 100)
      : 0;

  const isAvailable = product.stockQuantity > 0;

  const cartItem = items.find((item) => item.product.id === product.id);

  const isAtStockLimit =
    !!cartItem && cartItem.quantity >= product.stockQuantity;

  useEffect(() => {
    if (!added) return;

    const timer = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(timer);
  }, [added]);

  const handleAddToCart = () => {
    if (!isAvailable || isAtStockLimit) return;
    addToCart(product);
    setAdded(true);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8DFC9] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#166534]/30 hover:shadow-xl">
      <Link
        to={`/products/${product.id}`}
        className="relative block overflow-hidden bg-[#F7F2E8]"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            onError={(event) => {
              event.currentTarget.src =
                "https://placehold.co/500x400?text=Product";
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

          {discount > 0 && (
            <span className="absolute left-3 top-3 rounded-lg bg-[#E9A23B] px-3 py-1.5 text-xs font-extrabold text-[#422006] shadow-sm">
              {discount}% OFF
            </span>
          )}

          <span className="absolute right-3 top-3 rounded-full bg-white/95 p-2 text-[#166534] shadow-sm transition group-hover:bg-[#166534] group-hover:text-white">
            <ArrowUpRight size={16} />
          </span>

          {!isAvailable && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/45">
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-gray-800">
                Out of Stock
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[11px] font-extrabold uppercase tracking-wider text-[#166534]">
            {product.categoryName}
          </p>
          {isAvailable && (
            <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[#64805D]">
              <Leaf size={12} />
              Available
            </span>
          )}
        </div>

        <Link to={`/products/${product.id}`}>
          <h3 className="mt-2 min-h-12 line-clamp-2 text-base font-bold leading-6 text-[#1F2937] transition hover:text-[#166534]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 truncate text-xs text-[#788278]">
          {product.unit}
          {product.brand ? ` · ${product.brand}` : ""}
        </p>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <p className="text-xl font-extrabold tracking-tight text-[#166534]">
              ₹{Number(product.finalPrice).toFixed(2)}
            </p>
            {product.finalPrice < product.price && (
              <p className="mt-0.5 text-xs text-[#9CA3AF] line-through">
                ₹{Number(product.price).toFixed(2)}
              </p>
            )}
          </div>

          {discount > 0 && (
            <span className="rounded-md bg-[#FFF4D9] px-2 py-1 text-[10px] font-bold text-[#A16207]">
              Save {discount}%
            </span>
          )}
        </div>

        {cartItem && (
          <p className="mt-3 rounded-lg bg-[#F2F7ED] px-3 py-2 text-xs font-medium text-[#166534]">
            {cartItem.quantity} already in your basket
          </p>
        )}

        <div className="mt-auto space-y-2 pt-4">
          <button
            type="button"
            disabled={!isAvailable || isAtStockLimit}
            onClick={handleAddToCart}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition ${
              added
                ? "bg-[#E8F2DF] text-[#166534]"
                : "bg-[#166534] text-white hover:bg-[#14532D]"
            } disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400`}
          >
            {added ? (
              <>
                <Check size={17} />
                Added to Basket
              </>
            ) : isAtStockLimit ? (
              "Maximum Stock Added"
            ) : (
              <>
                <ShoppingCart size={17} />
                {isAvailable ? "Add to Cart" : "Out of Stock"}
              </>
            )}
          </button>

          <button
            type="button"
            disabled={!isAvailable}
            onClick={() => navigate(`/subscribe/${product.id}`)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE8D6] bg-white px-3 py-2.5 text-sm font-semibold text-[#166534] transition hover:border-[#166534] hover:bg-[#F2F7ED] disabled:cursor-not-allowed disabled:border-gray-200 disabled:text-gray-400"
          >
            <CalendarDays size={16} />
            Subscribe
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;