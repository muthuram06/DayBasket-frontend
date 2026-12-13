import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  CalendarDays,
  Pause,
  Play,
  XCircle,
  RefreshCw,
} from "lucide-react";

import {
  getMySubscriptions,
  pauseSubscription,
  resumeSubscription,
  cancelSubscription,
  type Subscription,
} from "../services/subscriptionService";

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const formatDay = (day: string) =>
  day.charAt(0) + day.slice(1).toLowerCase();

const Subscriptions = () => {
  const location = useLocation();

  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(
    (location.state as { message?: string } | null)?.message || ""
  );
  const [actionId, setActionId] = useState<number | null>(null);

  const loadSubscriptions = useCallback(async () => {
    setError("");

    try {
      const data = await getMySubscriptions();
      setSubscriptions(data);
    } catch (err) {
      console.error("Failed to load subscriptions:", err);
      setError("Unable to load subscriptions. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSubscriptions();
  }, [loadSubscriptions]);

  const handleAction = async (
    id: number,
    action: "pause" | "resume" | "cancel"
  ) => {
    if (
      action === "cancel" &&
      !window.confirm("Are you sure you want to cancel this subscription?")
    ) {
      return;
    }

    setActionId(id);
    setError("");
    setMessage("");

    try {
      if (action === "pause") {
        await pauseSubscription(id);
        setMessage("Subscription paused successfully.");
      } else if (action === "resume") {
        await resumeSubscription(id);
        setMessage("Subscription resumed successfully.");
      } else {
        await cancelSubscription(id);
        setMessage("Subscription cancelled successfully.");
      }

      await loadSubscriptions();
    } catch (err: any) {
      console.error(`Subscription ${action} failed:`, err);
      setError(
        err?.response?.data?.message ||
        `Unable to ${action} this subscription. Please try again.`
      );
    } finally {
      setActionId(null);
    }
  };

  const statusStyle = (status: Subscription["status"]) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-800";
      case "PAUSED":
        return "bg-amber-100 text-amber-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return <div className="p-20 text-center">Loading your subscriptions...</div>;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-green-700">
            <CalendarDays size={18} />
            DAYBASKET RECURRING DELIVERIES
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            My Subscriptions
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your regular grocery deliveries.
          </p>
        </div>

        <Link
          to="/products"
          className="rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
        >
          Browse Products
        </Link>
      </div>

      {message && (
        <div className="mt-6 rounded-xl bg-green-50 p-4 text-sm text-green-800">
          {message}
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {subscriptions.length === 0 ? (
        <div className="mt-10 rounded-2xl border bg-white px-6 py-16 text-center">
          <CalendarDays size={42} className="mx-auto text-gray-400" />
          <h2 className="mt-4 text-xl font-semibold text-gray-800">
            No subscriptions yet
          </h2>
          <p className="mt-2 text-gray-500">
            Subscribe to products you regularly need.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-block rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5">
          {subscriptions.map((subscription) => (
            <article
              key={subscription.id}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {subscription.productName}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    SKU: {subscription.productSku}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                    subscription.status
                  )}`}
                >
                  {subscription.status}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-xs text-gray-500">Quantity per delivery</p>
                  <p className="mt-1 font-semibold">
                    {subscription.quantity} {subscription.unit}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Schedule</p>
                  <p className="mt-1 font-semibold">
                    {subscription.scheduleType}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Start date</p>
                  <p className="mt-1 font-semibold">
                    {formatDate(subscription.startDate)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">End date</p>
                  <p className="mt-1 font-semibold">
                    {subscription.endDate
                      ? formatDate(subscription.endDate)
                      : "No end date"}
                  </p>
                </div>

                {subscription.daysOfWeek.length > 0 && (
                  <div className="sm:col-span-2">
                    <p className="text-xs text-gray-500">Delivery days</p>
                    <p className="mt-1 font-semibold">
                      {subscription.daysOfWeek.map(formatDay).join(", ")}
                    </p>
                  </div>
                )}

                <div className="sm:col-span-2 lg:col-span-3">
                  <p className="text-xs text-gray-500">Delivery address</p>
                  <p className="mt-1 font-medium text-gray-800">
                    {subscription.deliveryAddress}
                  </p>
                </div>
              </div>

              {subscription.status !== "CANCELLED" && (
                <div className="mt-6 flex flex-wrap gap-3 border-t pt-5">
                  {subscription.status === "ACTIVE" ? (
                    <button
                      disabled={actionId === subscription.id}
                      onClick={() =>
                        handleAction(subscription.id, "pause")
                      }
                      className="flex items-center gap-2 rounded-lg border border-amber-500 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50 disabled:opacity-50"
                    >
                      <Pause size={16} />
                      {actionId === subscription.id ? "Please wait..." : "Pause"}
                    </button>
                  ) : (
                    <button
                      disabled={actionId === subscription.id}
                      onClick={() =>
                        handleAction(subscription.id, "resume")
                      }
                      className="flex items-center gap-2 rounded-lg border border-green-600 px-4 py-2 text-sm font-semibold text-green-700 hover:bg-green-50 disabled:opacity-50"
                    >
                      <Play size={16} />
                      {actionId === subscription.id ? "Please wait..." : "Resume"}
                    </button>
                  )}

                  <button
                    disabled={actionId === subscription.id}
                    onClick={() =>
                      handleAction(subscription.id, "cancel")
                    }
                    className="flex items-center gap-2 rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    <XCircle size={16} />
                    Cancel Subscription
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <button
        onClick={() => {
          setLoading(true);
          loadSubscriptions();
        }}
        className="mt-6 flex items-center gap-2 text-sm font-medium text-green-700 hover:underline"
      >
        <RefreshCw size={15} />
        Refresh subscriptions
      </button>
    </div>
  );
};

export default Subscriptions;