import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  PackageCheck,
  ShoppingBasket,
  RefreshCw,
  Clock,
} from "lucide-react";
import {
  getMyOrders,
  type OrderResponse,
} from "../services/orderService";

const POLLING_INTERVAL = 10000;

const MyOrders = () => {
  const [orders, setOrders] = useState<OrderResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const location = useLocation();

  const successMessage = (
    location.state as { successMessage?: string } | null
  )?.successMessage;

  const fetchOrders = useCallback(async (isBackground = false) => {
    try {
      if (isBackground) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const data = await getMyOrders();

      setOrders(data);
      setError("");
      setLastUpdated(new Date());
    } catch (err: unknown) {
      console.error("Failed to fetch orders:", err);

      // Don't replace existing orders with an error during background polling.
      if (!isBackground) {
        setError(
          "Unable to load your orders. Please refresh and try again."
        );
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    let requestInProgress = false;

    const loadOrders = async () => {
      if (requestInProgress || !active) return;

      requestInProgress = true;

      try {
        const data = await getMyOrders();

        if (active) {
          setOrders(data);
          setError("");
          setLastUpdated(new Date());
        }
      } catch (err: unknown) {
        console.error("Failed to refresh orders:", err);

        if (active && orders.length === 0) {
          setError(
            "Unable to load your orders. Please refresh and try again."
          );
        }
      } finally {
        requestInProgress = false;

        if (active) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    };

    // Initial fetch
    void loadOrders();

    // Automatically check for order updates every 10 seconds
    const intervalId = window.setInterval(() => {
      void loadOrders();
    }, POLLING_INTERVAL);

    // Refresh when the customer returns to this browser tab
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void loadOrders();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusStyle = (status: string) => {
    switch (status.toUpperCase()) {
      case "DELIVERED":
      case "PAID":
        return "bg-[#E8F2DF] text-[#166534]";

      case "CANCELLED":
      case "FAILED":
        return "bg-red-50 text-red-700";

      case "PENDING":
      case "PAYMENT_PENDING":
        return "bg-[#FFF4D9] text-[#A16207]";

      case "PLACED":
      case "CONFIRMED":
      case "PACKED":
      case "OUT_FOR_DELIVERY":
        return "bg-blue-50 text-blue-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] bg-[#FFF9ED] px-6 py-20 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#E8F2DF] border-t-[#166534]" />
        <p className="mt-5 text-[#647067]">
          Loading your orders...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] bg-[#FFF9ED]">
      <div className="mx-auto max-w-5xl px-5 py-12 md:px-6">

        {/* Page heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#166534]">
              Order History
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#1F2937]">
              My Orders
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void fetchOrders(true)}
              disabled={refreshing}
              className="flex items-center gap-2 rounded-xl border border-[#D8E5D5] bg-white px-4 py-2.5 text-sm font-semibold text-[#166534] transition hover:bg-[#E8F2DF] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              to="/products"
              className="rounded-xl bg-[#166534] px-5 py-2.5 font-semibold text-white transition hover:bg-[#14532D]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Automatic update information */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D8E5D5] bg-white/80 px-4 py-3 text-xs text-[#647067]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
            </span>

            Order status updates automatically every 10 seconds.
          </div>

          {lastUpdated && (
            <div className="flex items-center gap-1">
              <Clock size={13} />
              Last updated:{" "}
              {lastUpdated.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </div>
          )}
        </div>

        {successMessage && (
          <div className="mt-6 rounded-xl border border-green-200 bg-[#E8F2DF] p-4 text-sm text-[#166534]">
            {successMessage}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}

            <button
              onClick={() => void fetchOrders(false)}
              className="ml-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {!error && orders.length === 0 && (
          <div className="mt-10 rounded-3xl border border-[#E8DFC9] bg-white p-12 text-center shadow-sm">
            <ShoppingBasket
              size={42}
              className="mx-auto text-[#166534]"
            />

            <h2 className="mt-5 text-xl font-bold text-[#1F2937]">
              No orders yet
            </h2>

            <p className="mt-3 text-sm text-[#647067]">
              Your orders will appear here after you successfully place an
              order.
            </p>

            <Link
              to="/products"
              className="mt-6 inline-block rounded-xl bg-[#166534] px-6 py-3 font-semibold text-white hover:bg-[#14532D]"
            >
              Start Shopping
            </Link>
          </div>
        )}

        {/* Order cards */}
        <div className="mt-8 space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="overflow-hidden rounded-2xl border border-[#E8DFC9] bg-white shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8DFC9] bg-[#F5EBD7]/60 p-5">
                <div>
                  <p className="text-xs font-medium text-[#647067]">
                    Order Number
                  </p>

                  <h2 className="mt-1 font-bold text-[#1F2937]">
                    {order.orderNumber}
                  </h2>

                  <p className="mt-1 text-sm text-[#647067]">
                    {formatDate(order.createdAt)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.status)}`}
                  >
                    {order.status.replaceAll("_", " ")}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.paymentStatus)}`}
                  >
                    Payment: {order.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2">
                  <PackageCheck
                    size={19}
                    className="text-[#166534]"
                  />

                  <h3 className="font-semibold text-[#1F2937]">
                    Ordered Products
                  </h3>
                </div>

                <div className="mt-4 space-y-3">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DFC9] pb-3 text-sm"
                    >
                      <div>
                        <p className="font-medium text-[#1F2937]">
                          {item.productName}
                        </p>

                        <p className="mt-1 text-[#647067]">
                          {item.quantity} × ₹
                          {item.unitPrice.toFixed(2)}
                          {item.unit ? ` / ${item.unit}` : ""}
                        </p>
                      </div>

                      <p className="font-semibold text-[#1F2937]">
                        ₹{item.subtotal.toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-semibold text-[#1F2937]">
                      Delivery Address
                    </p>

                    <p className="mt-1 whitespace-pre-line text-sm leading-6 text-[#647067]">
                      {order.deliveryAddress}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#1F2937]">
                      Payment Method
                    </p>

                    <p className="mt-1 text-sm text-[#647067]">
                      {order.paymentMethod === "COD"
                        ? "Cash on Delivery"
                        : "Razorpay"}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E8DFC9] pt-4">
                  <span className="font-semibold text-[#1F2937]">
                    Order Total
                  </span>

                  <span className="text-xl font-bold text-[#166534]">
                    ₹{order.totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;