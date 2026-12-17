import { Link } from "react-router-dom";
import { Trash2, ShoppingBasket, Minus, Plus, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="min-h-[60vh] bg-[#FFF9ED]">
      <div className="mx-auto max-w-5xl px-5 py-12 md:px-6 md:py-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#166534]">
            Your Basket
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[#1F2937]">
            Shopping Cart
          </h1>
          <p className="mt-2 text-sm text-[#647067]">
            Review your everyday essentials before checkout.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#E8DFC9] bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E8F2DF] text-[#166534]">
              <ShoppingBasket size={36} />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-[#1F2937]">
              Your basket is empty
            </h2>

            <p className="mt-2 text-sm text-[#647067]">
              Looks like you haven't added anything yet.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#166534] px-6 py-3 font-semibold text-white transition hover:bg-[#14532D]"
            >
              Start Shopping
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="mt-9 grid items-start gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-[#E8DFC9] bg-white p-5 shadow-sm"
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/products/${item.product.id}`}
                      className="font-semibold text-[#1F2937] transition hover:text-[#166534]"
                    >
                      {item.product.name}
                    </Link>

                    <p className="mt-1 text-sm text-[#647067]">
                      ₹{Number(item.product.finalPrice).toFixed(2)}
                      {item.product.unit ? ` / ${item.product.unit}` : ""}
                    </p>

                    <p className="mt-2 text-sm font-semibold text-[#166534]">
                      ₹
                      {(
                        Number(item.product.finalPrice) * item.quantity
                      ).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-lg border border-[#E8DFC9] bg-[#FFF9ED]">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="p-2 text-[#166534] transition hover:bg-[#E8F2DF]"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="min-w-8 text-center text-sm font-semibold text-[#1F2937]">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        disabled={
                          item.quantity >= item.product.stockQuantity
                        }
                        aria-label="Increase quantity"
                        className="p-2 text-[#166534] transition hover:bg-[#E8F2DF] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      aria-label={`Remove ${item.product.name} from cart`}
                      className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="rounded-2xl border border-[#E8DFC9] bg-white p-6 shadow-sm lg:sticky lg:top-24">
              <h2 className="text-xl font-bold text-[#1F2937]">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm text-[#647067]">
                <span>Items</span>
                <span>{items.length}</span>
              </div>

              <div className="mt-4 flex justify-between border-b border-[#E8DFC9] pb-5 text-sm text-[#647067]">
                <span>Subtotal</span>
                <span className="font-medium text-[#1F2937]">
                  ₹{subtotal.toFixed(2)}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-semibold text-[#1F2937]">
                  Total
                </span>
                <span className="text-xl font-bold text-[#166534]">
                  ₹{subtotal.toFixed(2)}
                </span>
              </div>

              <p className="mt-2 text-xs leading-5 text-[#647067]">
                Delivery charges, if applicable, will be calculated at checkout.
              </p>

              <Link
                to="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#166534] py-3 font-semibold text-white transition hover:bg-[#14532D]"
              >
                Proceed to Checkout
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/products"
                className="mt-4 block text-center text-sm font-medium text-[#166534] hover:underline"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;