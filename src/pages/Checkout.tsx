import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  createOrder,
  verifyPayment,
  type PaymentMethod,
} from "../services/orderService";

interface RazorpayPaymentResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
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
      existingScript.addEventListener("load", () => resolve(true));
      existingScript.addEventListener("error", () => resolve(false));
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

      // Cash on Delivery
      if (paymentMethod === "COD") {
        clearCart();

        setSuccessMessage(
          `Your order ${order.orderNumber} has been placed successfully.`
        );

        navigate("/my-orders", {
          state: {
            successMessage: `Order ${order.orderNumber} placed successfully.`,
          },
        });

        return;
      }

      // Razorpay online payment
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
        theme: {
          color: "#15803d",
        },

        handler: async (paymentResponse) => {
          try {
            const verifiedOrder = await verifyPayment({
              razorpayOrderId: paymentResponse.razorpay_order_id,
              razorpayPaymentId: paymentResponse.razorpay_payment_id,
              razorpaySignature: paymentResponse.razorpay_signature,
            });

            clearCart();

            navigate("/my-orders", {
              state: {
                successMessage: `Payment successful. Order ${verifiedOrder.orderNumber} is confirmed.`,
              },
            });
          } catch {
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

  if (items.length === 0) {
    return (
      <div className="p-20 text-center">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <Link
          to="/products"
          className="mt-4 inline-block text-green-700 hover:underline"
        >
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <h1 className="text-3xl font-bold text-gray-900">
        Checkout
      </h1>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <section className="rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-bold">
            Delivery Details
          </h2>

          <label
            htmlFor="deliveryAddress"
            className="mt-5 block text-sm font-medium text-gray-700"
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
            className="mt-2 w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
          />

          <p className="mt-1 text-xs text-gray-500">
            Please provide your complete address for delivery.
          </p>

          <h2 className="mt-8 text-xl font-bold">
            Payment Method
          </h2>

          <div className="mt-4 space-y-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:border-green-600">
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={() => setPaymentMethod("COD")}
                className="accent-green-700"
              />
              <div>
                <p className="font-semibold">
                  Cash on Delivery
                </p>
                <p className="text-sm text-gray-500">
                  Pay when your order arrives.
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 hover:border-green-600">
              <input
                type="radio"
                name="paymentMethod"
                value="RAZORPAY"
                checked={paymentMethod === "RAZORPAY"}
                onChange={() =>
                  setPaymentMethod("RAZORPAY")
                }
                className="accent-green-700"
              />
              <div>
                <p className="font-semibold">
                  Pay Online
                </p>
                <p className="text-sm text-gray-500">
                  UPI, cards and other supported methods via Razorpay.
                </p>
              </div>
            </label>
          </div>
        </section>

        <section className="h-fit rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-bold">
            Order Summary
          </h2>

          <div className="mt-4 space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex justify-between gap-4 border-b pb-3 text-sm"
              >
                <span className="text-gray-700">
                  {item.product.name} × {item.quantity}
                </span>

                <span className="font-medium">
                  ₹
                  {(
                    item.product.finalPrice * item.quantity
                  ).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between text-xl font-bold">
            <span>Estimated Total</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <p className="mt-2 text-xs text-gray-500">
            Final amount is calculated by the server using current product prices.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-700"
            >
              {successMessage}
            </div>
          )}

          <button
            type="button"
            onClick={handleCheckout}
            disabled={isProcessing || items.length === 0}
            className="mt-6 w-full rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isProcessing
              ? "Processing..."
              : paymentMethod === "COD"
                ? "Place Order"
                : "Proceed to Payment"}
          </button>

          <Link
            to="/cart"
            className="mt-4 block text-center text-sm text-gray-600 hover:text-green-700"
          >
            Return to Cart
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Checkout;