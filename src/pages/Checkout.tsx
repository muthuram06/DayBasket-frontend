import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBasket,
  MapPin,
  CreditCard,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

import {
  createOrder,
  verifyPayment,
  type PaymentMethod,
} from "../services/orderService";

interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;

  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };

  theme?: {
    color: string;
  };

  handler: (response: RazorpayPaymentResponse) => void;

  modal?: {
    ondismiss?: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;

  on: (
    event: string,
    callback: (response: {
      error?: {
        description?: string;
      };
    }) => void
  ) => void;
}

declare global {
  interface Window {
    Razorpay?: new (
      options: RazorpayOptions
    ) => RazorpayInstance;
  }
}

const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(true), {
        once: true,
      });

      existingScript.addEventListener("error", () => resolve(false), {
        once: true,
      });

      // Handle a script that has already finished loading.
      if (window.Razorpay) {
        resolve(true);
      }

      return;
    }

    const script = document.createElement("script");

    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();

  const navigate = useNavigate();

  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("COD");

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleCheckout = async () => {
    setError("");
    setSuccessMessage("");

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!deliveryAddress.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    if (
      paymentMethod === "RAZORPAY" &&
      (!user?.fullName || !user?.email)
    ) {
      setError(
        "Customer details are unavailable. Please log in again."
      );
      return;
    }

    setIsProcessing(true);

    try {
      const order = await createOrder({
        paymentMethod,
        deliveryAddress: deliveryAddress.trim(),
        items: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      });

      // CASH ON DELIVERY
      if (paymentMethod === "COD") {
        clearCart();

        navigate("/my-orders", {
          state: {
            successMessage: `Order ${order.orderNumber} placed successfully.`,
          },
        });

        return;
      }

      // RAZORPAY PAYMENT
      if (!order.razorpayOrderId || !order.razorpayKeyId) {
        throw new Error(
          "Razorpay order details were not returned by the server."
        );
      }

      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded || !window.Razorpay) {
        throw new Error(
          "Unable to load Razorpay Checkout. Please try again."
        );
      }

      const options: RazorpayOptions = {
        key: order.razorpayKeyId,

        amount: Math.round(order.totalAmount * 100),

        currency: "INR",

        name: "DayBasket",

        description: `Payment for order ${order.orderNumber}`,

        order_id: order.razorpayOrderId,

        // Logged-in customer information
        prefill: {
          name: user?.fullName ?? "",
          email: user?.email ?? "",
          contact: user?.phone ?? "",
        },

        theme: {
          color: "#166534",
        },

        // Verify payment with backend
        handler: async (paymentResponse) => {
          try {
            const verifiedOrder = await verifyPayment({
              razorpayOrderId:
                paymentResponse.razorpay_order_id,

              razorpayPaymentId:
                paymentResponse.razorpay_payment_id,

              razorpaySignature:
                paymentResponse.razorpay_signature,
            });

            clearCart();

            navigate("/my-orders", {
              state: {
                successMessage: `Payment successful. Order ${verifiedOrder.orderNumber} is confirmed.`,
              },
            });
          } catch (verificationError) {
            console.error(
              "Payment verification failed:",
              verificationError
            );

            setError(
              "Payment verification failed. Please contact support with your order number: " +
                order.orderNumber
            );
          } finally {
            setIsProcessing(false);
          }
        },

        modal: {
          ondismiss: () => {
            setIsProcessing(false);

            setError(
              "Payment window closed. Your order is still pending payment. You can retry after checking your orders."
            );
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        setIsProcessing(false);

        setError(
          response.error?.description ||
            "Payment failed. Please try again."
        );
      });

      razorpay.open();
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to place your order. Please try again.";

      setError(message);
      setIsProcessing(false);
    }
  };

  // EMPTY CART
  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] bg-[#FFF9ED] px-5 py-20 text-center">
        <ShoppingBasket
          size={48}
          className="mx-auto text-[#166534]"
        />

        <h2 className="mt-5 text-2xl font-bold text-[#1F2937]">
          Your cart is empty
        </h2>

        <Link
          to="/products"
          className="mt-6 inline-block rounded-xl bg-[#166534] px-6 py-3 font-semibold text-white hover:bg-[#14532D]"
        >
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] bg-[#FFF9ED]">
      <div className="mx-auto max-w-5xl px-5 py-12 md:px-6">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#166534] hover:underline"
        >
          <ArrowLeft size={16} />
          Return to Cart
        </Link>

        <h1 className="mt-5 text-3xl font-bold text-[#1F2937]">
          Checkout
        </h1>

        <p className="mt-2 text-sm text-[#647067]">
          Almost there! Complete your delivery and payment details.
        </p>

        <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
          {/* DELIVERY AND PAYMENT DETAILS */}
          <section className="rounded-2xl border border-[#E8DFC9] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#E8F2DF] p-2 text-[#166534]">
                <MapPin size={21} />
              </div>

              <h2 className="text-xl font-bold text-[#1F2937]">
                Delivery Details
              </h2>
            </div>

            <label
              htmlFor="deliveryAddress"
              className="mt-6 block text-sm font-medium text-[#1F2937]"
            >
              Complete delivery address
            </label>

            <textarea
              id="deliveryAddress"
              value={deliveryAddress}
              onChange={(event) =>
                setDeliveryAddress(event.target.value)
              }
              placeholder="Enter house number, street, area, city, state and pincode"
              rows={5}
              maxLength={1000}
              className="mt-2 w-full rounded-xl border border-[#E8DFC9] bg-[#FFFDF8] p-3 text-sm outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-[#E8F2DF]"
            />

            <p className="mt-2 text-xs text-[#647067]">
              Please provide your complete address for delivery.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div className="rounded-xl bg-[#E8F2DF] p-2 text-[#166534]">
                <CreditCard size={21} />
              </div>

              <h2 className="text-xl font-bold text-[#1F2937]">
                Payment Method
              </h2>
            </div>

            <div className="mt-5 space-y-3">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8DFC9] p-4 transition hover:border-[#166534]">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                  className="mt-1 accent-[#166534]"
                />

                <div>
                  <p className="font-semibold text-[#1F2937]">
                    Cash on Delivery
                  </p>

                  <p className="mt-1 text-sm text-[#647067]">
                    Pay when your order arrives.
                  </p>
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8DFC9] p-4 transition hover:border-[#166534]">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="RAZORPAY"
                  checked={paymentMethod === "RAZORPAY"}
                  onChange={() => setPaymentMethod("RAZORPAY")}
                  className="mt-1 accent-[#166534]"
                />

                <div>
                  <p className="font-semibold text-[#1F2937]">
                    Pay Online
                  </p>

                  <p className="mt-1 text-sm text-[#647067]">
                    UPI, cards and other supported methods via Razorpay.
                  </p>
                </div>
              </label>
            </div>

            {user && paymentMethod === "RAZORPAY" && (
              <div className="mt-5 rounded-xl border border-[#E8DFC9] bg-[#FFFDF8] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#647067]">
                  Payment contact details
                </p>

                <p className="mt-2 text-sm font-medium text-[#1F2937]">
                  {user.fullName}
                </p>

                <p className="mt-1 text-sm text-[#647067]">
                  {user.email}
                </p>

                <p className="mt-1 text-sm text-[#647067]">
                  {user.phone || "Phone number not provided"}
                </p>

                <p className="mt-2 text-xs text-[#647067]">
                  These details will be prefilled in Razorpay Checkout.
                </p>
              </div>
            )}
          </section>

          {/* ORDER SUMMARY */}
          <section className="h-fit rounded-2xl border border-[#E8DFC9] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#1F2937]">
              Order Summary
            </h2>

            <div className="mt-5 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between gap-4 border-b border-[#E8DFC9] pb-3 text-sm"
                >
                  <span className="text-[#647067]">
                    {item.product.name} × {item.quantity}
                  </span>

                  <span className="font-semibold text-[#1F2937]">
                    ₹
                    {(
                      item.product.finalPrice * item.quantity
                    ).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between text-xl font-bold">
              <span className="text-[#1F2937]">
                Estimated Total
              </span>

              <span className="text-[#166534]">
                ₹{subtotal.toFixed(2)}
              </span>
            </div>

            <p className="mt-3 text-xs leading-5 text-[#647067]">
              Final amount is calculated by the server using current product
              prices.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-green-200 bg-[#E8F2DF] p-3 text-sm text-[#166534]"
              >
                {successMessage}
              </div>
            )}

            <button
              type="button"
              onClick={handleCheckout}
              disabled={isProcessing || items.length === 0}
              className="mt-6 w-full rounded-xl bg-[#166534] px-5 py-3.5 font-semibold text-white transition hover:bg-[#14532D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isProcessing
                ? "Processing..."
                : paymentMethod === "COD"
                  ? "Place Order"
                  : "Proceed to Payment"}
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#647067]">
              <ShieldCheck size={15} />
              Secure order processing
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Checkout;