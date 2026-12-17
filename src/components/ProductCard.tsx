import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Star, CalendarDays, Leaf } from "lucide-react";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const image =
    product.imageUrls?.[0] ||
    "https://placehold.co/500x400?text=DayBasket";

  const discount =
    product.discountPrice !== null && product.price > 0
      ? Math.round(
          ((product.price - product.discountPrice) / product.price) * 100
        )
      : 0;

  const isAvailable = product.stockQuantity > 0;

  const handleSubscribe = () => {
    navigate(`/subscribe/${product.id}`);
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E8DFC9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#166534]/30 hover:shadow-lg">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F5EBD7]">
          <img
            src={image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/500x400?text=Product";
            }}
          />

          {discount > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-[#E9A23B] px-3 py-1 text-xs font-bold text-[#422006] shadow-sm">
              {discount}% OFF
            </span>
          )}

          {!isAvailable && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-800">
                Out of Stock
              </span>
            </div>
          )}

          <span className="absolute right-3 top-3 rounded-full bg-[#FFF9ED]/95 p-2 text-[#166534]">
            <Leaf size={16} />
          </span>
        </div>
      </Link>

      <div className="p-4">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#166534]">
          {product.categoryName}
        </p>

        <Link to={`/products/${product.id}`}>
          <h3 className="mb-1 min-h-12 line-clamp-2 font-semibold text-[#1F2937] transition hover:text-[#166534]">
            {product.name}
          </h3>
        </Link>

        <p className="mb-3 text-xs text-[#647067]">
          {product.unit} {product.brand ? `• ${product.brand}` : ""}
        </p>

        <div className="mb-4 flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-[#166534]">
              ₹{Number(product.finalPrice).toFixed(2)}
            </span>

            {product.finalPrice < product.price && (
              <span className="ml-2 text-xs text-[#9CA3AF] line-through">
                ₹{Number(product.price).toFixed(2)}
              </span>
            )}
          </div>

          <span className="flex items-center gap-1 rounded-full bg-[#FFF4D9] px-2 py-1 text-xs font-medium text-[#A16207]">
            <Star size={13} fill="currentColor" />
            New
          </span>
        </div>

        <button
          disabled={!isAvailable}
          onClick={() => addToCart(product)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#166534] py-2.5 text-sm font-semibold text-white transition hover:bg-[#14532D] disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
        >
          <ShoppingCart size={17} />
          {isAvailable ? "Add to Cart" : "Out of Stock"}
        </button>

        <button
          disabled={!isAvailable}
          onClick={handleSubscribe}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-[#166534] bg-white py-2.5 text-sm font-semibold text-[#166534] transition hover:bg-[#E8F2DF] disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
        >
          <CalendarDays size={17} />
          Subscribe
        </button>
      </div>
    </article>
  );
};

export default ProductCard;