import { Link } from "react-router-dom";
import {
  Trash2,
  ShoppingBasket,
  Minus,
  Plus,
  ArrowRight,
  Truck,
  ShieldCheck,
  ShoppingBag,
  PackageCheck,
  Leaf,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { items, subtotal, cartCount, updateQuantity, removeFromCart } =
    useCart();

  return (
    <div className="min-h-[60vh] bg-[#FFF9ED]">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#166534]">
              Your Basket
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#1F2937] md:text-4xl">
              Shopping Cart
            </h1>
            <p className="mt-2 text-sm text-[#647067]">
              Review your everyday essentials before checkout.
            </p>
          </div>

          {items.length > 0 && (
            <div className="flex items-center gap-2 self-start rounded-full border border-[#E8DFC9] bg-white px-4 py-2 text-sm font-medium text-[#166534] sm:self-auto">
              <ShoppingBag size={17} />
              {cartCount} items in your basket
            </div>
          )}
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
              Discover fresh essentials for your home.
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
          <div className="mt-9 grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_370px]">
            <section className="min-w-0">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#1F2937]">
                  Basket Items
                </h2>
                <span className="text-sm text-[#647067]">
                  {items.length} products
                </span>
              </div>

              <div className="space-y-4">
                {items.map((item) => {
                  const image =
                    item.product.imageUrls?.[0] ||
                    "https://placehold.co/200x200?text=Product";

                  const lineTotal =
                    Number(item.product.finalPrice) * item.quantity;

                  return (
                    <article
                      key={item.product.id}
                      className="rounded-2xl border border-[#E8DFC9] bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <Link
                          to={`/products/${item.product.id}`}
                          className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-[#F5EBD7] sm:h-28 sm:w-28"
                        >
                          <img
                            src={image}
                            alt={item.product.name}
                            className="h-full w-full object-cover transition duration-300 hover:scale-105"
                            onError={(e) => {
                              e.currentTarget.src =
                                "https://placehold.co/200x200?text=Product";
                            }}
                          />
                        </Link>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold uppercase tracking-wide text-[#166534]">
                            {item.product.categoryName}
                          </p>

                          <Link
                            to={`/products/${item.product.id}`}
                            className="mt-1 block text-base font-bold text-[#1F2937] transition hover:text-[#166534]"
                          >
                            {item.product.name}
                          </Link>

                          <p className="mt-1 text-sm text-[#647067]">
                            {item.product.unit}
                            {item.product.brand
                              ? ` • ${item.product.brand}`
                              : ""}
                          </p>

                          <p className="mt-2 text-sm font-medium text-[#166534]">
                            ₹{Number(item.product.finalPrice).toFixed(2)} each
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F0E8D9] pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                          <div className="flex items-center rounded-xl border border-[#E8DFC9] bg-[#FFF9ED]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1
                                )
                              }
                              disabled={item.quantity <= 1}
                              aria-label="Decrease quantity"
                              className="rounded-l-xl p-2.5 text-[#166534] transition hover:bg-[#E8F2DF] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Minus size={15} />
                            </button>

                            <span className="min-w-9 text-center text-sm font-bold text-[#1F2937]">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1
                                )
                              }
                              disabled={
                                item.quantity >= item.product.stockQuantity
                              }
                              aria-label="Increase quantity"
                              className="rounded-r-xl p-2.5 text-[#166534] transition hover:bg-[#E8F2DF] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Plus size={15} />
                            </button>
                          </div>

                          <div className="flex items-center gap-4">
                            <p className="font-bold text-[#166534]">
                              ₹{lineTotal.toFixed(2)}
                            </p>

                            <button
                              type="button"
                              onClick={() =>
                                removeFromCart(item.product.id)
                              }
                              aria-label={`Remove ${item.product.name} from cart`}
                              title="Remove item"
                              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#DDE9D3] bg-[#E8F2DF] p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white p-2 text-[#166534]">
                    <Leaf size={21} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#166534]">
                      Fresh essentials, delivered with care
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#647067]">
                      Your selected products are ready for checkout.
                      You can review your delivery address and payment method
                      on the next step.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#166534] hover:underline"
              >
                <ArrowRight size={16} className="rotate-180" />
                Continue Shopping
              </Link>
            </section>

            <aside className="space-y-5 xl:sticky xl:top-24">
              <div className="rounded-2xl border border-[#E8DFC9] bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-[#1F2937]">
                  Order Summary
                </h2>

                <div className="mt-6 space-y-4">
                  <div className="flex justify-between text-sm text-[#647067]">
                    <span>Total Products</span>
                    <span className="font-medium text-[#1F2937]">
                      {items.length}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm text-[#647067]">
                    <span>Total Quantity</span>
                    <span className="font-medium text-[#1F2937]">
                      {cartCount}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm text-[#647067]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#1F2937]">
                      ₹{subtotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-[#E8DFC9] pb-5 text-sm text-[#647067]">
                    <span>Delivery Charges</span>
                    <span className="font-medium text-[#647067]">
                      Calculated at checkout
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1F2937]">
                      Estimated Total
                    </span>
                    <span className="text-2xl font-bold text-[#166534]">
                      ₹{subtotal.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-xs leading-5 text-[#647067]">
                    Delivery charges and the final payable amount will be
                    confirmed by the server during checkout.
                  </p>
                </div>

                <Link
                  to="/checkout"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#166534] py-3.5 font-semibold text-white transition hover:bg-[#14532D]"
                >
                  Proceed to Checkout
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="rounded-2xl border border-[#E8DFC9] bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-[#E8F2DF] p-2 text-[#166534]">
                    <Truck size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1F2937]">
                      Delivery Information
                    </h3>
                    <p className="mt-1 text-sm leading-5 text-[#647067]">
                      Enter your complete delivery address during checkout
                      to continue.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-3 border-t border-[#F0E8D9] pt-4">
                  <div className="rounded-xl bg-[#FFF4D9] p-2 text-[#A16207]">
                    <PackageCheck size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1F2937]">
                      Order Tracking
                    </h3>
                    <p className="mt-1 text-sm leading-5 text-[#647067]">
                      Track your order status from your My Orders page after
                      placing your order.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[#F0E8D9] pt-4 text-xs text-[#647067]">
                  <ShieldCheck size={16} className="text-[#166534]" />
                  Secure order processing
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;