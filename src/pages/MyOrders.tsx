import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  getMyOrders,
  type OrderResponse,
} from "../services/orderService";

const MyOrders = () => {
  const [orders, setOrders] = useState<OrderResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();

  const successMessage = (
    location.state as { successMessage?: string } | null
  )?.successMessage;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMyOrders();
        setOrders(data);
      } catch (err: unknown) {
        console.error("Failed to fetch orders:", err);

        setError(
          "Unable to load your orders. Please refresh the page and try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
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
        return "bg-green-100 text-green-800";

      case "CANCELLED":
      case "FAILED":
        return "bg-red-100 text-red-800";

      case "PENDING":
      case "PAYMENT_PENDING":
        return "bg-yellow-100 text-yellow-800";

      case "PLACED":
      case "CONFIRMED":
      case "PACKED":
      case "OUT_FOR_DELIVERY":
        return "bg-blue-100 text-blue-800";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-20 text-center">
        <p className="text-lg text-gray-500">
          Loading your orders...
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-gray-900">
          My Orders
        </h1>

        <Link
          to="/products"
          className="rounded-lg bg-green-700 px-5 py-2.5 font-medium text-white hover:bg-green-800"
        >
          Continue Shopping
        </Link>
      </div>

      {successMessage && (
        <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800">
          {successMessage}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
        >
          {error}
          <button
            onClick={() => window.location.reload()}
            className="ml-2 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {!error && orders.length === 0 && (
        <div className="mt-10 rounded-2xl border bg-white p-12 text-center">
          <h2 className="text-xl font-semibold text-gray-800">
            No orders yet
          </h2>

          <p className="mt-3 text-gray-500">
            Your orders will appear here after you successfully place an order.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
          >
            Start Shopping
          </Link>
        </div>
      )}

      <div className="mt-8 space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="overflow-hidden rounded-2xl border bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b bg-gray-50 p-5">
              <div>
                <p className="text-sm text-gray-500">
                  Order Number
                </p>

                <h2 className="mt-1 font-bold text-gray-900">
                  {order.orderNumber}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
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
              <h3 className="font-semibold text-gray-800">
                Ordered Products
              </h3>

              <div className="mt-4 space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b pb-3 text-sm"
                  >
                    <div>
                      <p className="font-medium text-gray-800">
                        {item.productName}
                      </p>

                      <p className="mt-1 text-gray-500">
                        {item.quantity} × ₹
                        {item.unitPrice.toFixed(2)}
                        {item.unit ? ` / ${item.unit}` : ""}
                      </p>
                    </div>

                    <p className="font-semibold text-gray-900">
                      ₹{item.subtotal.toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    Delivery Address
                  </p>

                  <p className="mt-1 whitespace-pre-line text-sm text-gray-500">
                    {order.deliveryAddress}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-700">
                    Payment Method
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {order.paymentMethod === "COD"
                      ? "Cash on Delivery"
                      : "Razorpay"}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t pt-4">
                <span className="font-semibold text-gray-700">
                  Order Total
                </span>

                <span className="text-xl font-bold text-green-700">
                  ₹{order.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;