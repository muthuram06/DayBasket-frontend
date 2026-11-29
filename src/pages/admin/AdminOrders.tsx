import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  Search,
  ShoppingBag,
  Truck,
  MapPin,
  User,
} from "lucide-react";

import {
  getAdminOrders,
  getAdminDeliveryPartners,
  updateAdminOrderStatus,
  assignDeliveryPartner,
  type AdminOrder,
  type AdminDeliveryPartner,
} from "../../services/adminService";

const ORDER_STATUSES = [
  "PLACED",
  "CONFIRMED",
  "PACKED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

const statusStyle: Record<string, string> = {
  PLACED: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-indigo-100 text-indigo-700",
  PACKED: "bg-amber-100 text-amber-700",
  OUT_FOR_DELIVERY: "bg-purple-100 text-purple-700",
  DELIVERED: "bg-emerald-100 text-emerald-700",
  CANCELLED: "bg-red-100 text-red-700",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [partners, setPartners] = useState<AdminDeliveryPartner[]>([]);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingOrder, setUpdatingOrder] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [orderData, partnerData] = await Promise.all([
        getAdminOrders(filter),
        getAdminDeliveryPartners(),
      ]);

      setOrders(orderData);
      setPartners(partnerData);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Unable to load orders. Please check your admin login."
      );
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleStatusChange = async (
    orderId: number,
    status: string
  ) => {
    try {
      setUpdatingOrder(orderId);
      setMessage("");
      setError("");

      await updateAdminOrderStatus(orderId, status);

      setMessage(`Order status updated to ${status}.`);
      await loadData();
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Failed to update order status."
      );
    } finally {
      setUpdatingOrder(null);
    }
  };

  const handleAssignPartner = async (
    orderId: number,
    partnerId: number
  ) => {
    if (!partnerId) return;

    try {
      setUpdatingOrder(orderId);
      setMessage("");
      setError("");

      await assignDeliveryPartner(orderId, partnerId);

      setMessage("Delivery partner assigned successfully.");
      await loadData();
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Unable to assign delivery partner."
      );
    } finally {
      setUpdatingOrder(null);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const query = search.toLowerCase();

    return (
      order.orderNumber?.toLowerCase().includes(query) ||
      order.customerName?.toLowerCase().includes(query) ||
      order.customerEmail?.toLowerCase().includes(query)
    );
  });

  const activePartners = partners.filter((partner) => partner.active);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-700">
            ORDER MANAGEMENT
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Customer Orders
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Track orders, update their status and assign delivery partners.
          </p>
        </div>

        <button
          onClick={loadData}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {message && (
        <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Orders loaded</p>
            <ShoppingBag className="text-emerald-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">
            {orders.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Active delivery partners</p>
            <Truck className="text-emerald-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">
            {activePartners.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Orders awaiting delivery</p>
            <MapPin className="text-emerald-600" size={21} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">
            {
              orders.filter(
                (order) =>
                  order.status !== "DELIVERED" &&
                  order.status !== "CANCELLED"
              ).length
            }
          </p>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search order number, customer or email..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
          />
        </div>

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500"
        >
          <option value="ALL">All Orders</option>
          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center text-slate-500">
          Loading customer orders...
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
          <ShoppingBag className="mx-auto mb-3 text-slate-300" size={40} />
          <p className="font-semibold text-slate-700">No orders found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try changing the filter or search term.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredOrders.map((order) => (
            <div
              key={order.orderId}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
                <div>
                  <p className="font-bold text-slate-900">
                    {order.orderNumber}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {new Date(order.orderedAt).toLocaleString()}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    statusStyle[order.status] ||
                    "bg-slate-100 text-slate-700"
                  }`}
                >
                  {order.status?.replaceAll("_", " ")}
                </span>
              </div>

              <div className="grid gap-6 p-5 lg:grid-cols-2">
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <User size={17} className="text-emerald-600" />
                    Customer Information
                  </h3>

                  <p className="text-sm font-medium text-slate-800">
                    {order.customerName}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {order.customerEmail}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {order.customerPhone}
                  </p>

                  <div className="mt-4 rounded-lg bg-slate-50 p-3">
                    <p className="mb-1 flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <MapPin size={14} />
                      Delivery Address
                    </p>
                    <p className="text-sm text-slate-700">
                      {order.deliveryAddress}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 text-sm font-semibold text-slate-800">
                    Ordered Products
                  </h3>

                  <div className="space-y-3">
                    {order.items?.map((item) => (
                      <div
                        key={item.itemId}
                        className="flex justify-between gap-3 border-b border-slate-100 pb-3 text-sm"
                      >
                        <div>
                          <p className="font-medium text-slate-800">
                            {item.productName}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.productSku} · {item.quantity} × ₹
                            {Number(item.unitPrice).toFixed(2)}
                          </p>
                        </div>

                        <p className="font-semibold text-slate-800">
                          ₹{Number(item.subtotal).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex justify-between">
                    <span className="text-sm text-slate-500">
                      Total Amount
                    </span>
                    <span className="text-lg font-bold text-slate-900">
                      ₹{Number(order.totalAmount).toFixed(2)}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-700">
                      {order.paymentMethod}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-700">
                      Payment: {order.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 border-t border-slate-100 bg-slate-50 p-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Update Order Status
                  </label>

                  <select
                    value={order.status}
                    disabled={updatingOrder === order.orderId}
                    onChange={(event) =>
                      handleStatusChange(order.orderId, event.target.value)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 disabled:opacity-50"
                  >
                    {ORDER_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status.replaceAll("_", " ")}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Assign Delivery Partner
                  </label>

                  <select
                    value={order.deliveryPartnerId ?? ""}
                    disabled={
                      updatingOrder === order.orderId ||
                      order.status === "DELIVERED" ||
                      order.status === "CANCELLED"
                    }
                    onChange={(event) =>
                      handleAssignPartner(
                        order.orderId,
                        Number(event.target.value)
                      )
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 disabled:opacity-50"
                  >
                    <option value="">Select delivery partner</option>

                    {activePartners.map((partner) => (
                      <option key={partner.userid} value={partner.userid}>
                        {partner.fullname} ({partner.phone})
                      </option>
                    ))}
                  </select>

                  {order.deliveryPartnerName && (
                    <p className="mt-2 text-xs text-emerald-700">
                      Assigned to: {order.deliveryPartnerName}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;