import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  CalendarDays,
  Pause,
  Play,
  XCircle,
  RefreshCw,
  Clock,
  Package,
  History,
  SkipForward,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Pencil,
  Save,
  X,
} from "lucide-react";

import {
  getMySubscriptions,
  pauseSubscription,
  resumeSubscription,
  cancelSubscription,
  getUpcomingDeliveries,
  getDeliveryHistory,
  skipDelivery,
  updateSubscription,
  type Subscription,
  type SubscriptionDelivery,
  type SubscriptionSchedule,
} from "../services/subscriptionService";

import {
  getAddresses,
  type CustomerAddress,
} from "../services/customerService";

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const WEEKDAYS = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const formatDay = (day: string) =>
  day.charAt(0) + day.slice(1).toLowerCase();

const formatStatus = (status: string) =>
  status
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const deliveryStatusStyle = (status: string) => {
  switch (status) {
    case "UPCOMING":
    case "SCHEDULED":
      return "bg-blue-100 text-blue-800";
    case "GENERATED":
      return "bg-green-100 text-green-800";
    case "SKIPPED":
      return "bg-gray-100 text-gray-700";
    case "FAILED":
      return "bg-red-100 text-red-700";
    case "CANCELLED":
      return "bg-amber-100 text-amber-800";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

// --------------------------------------------------
// EDIT FORM TYPE
// --------------------------------------------------

interface EditForm {
  quantity: number;
  addressId: number;
  scheduleType: SubscriptionSchedule;
  daysOfWeek: string[];
}

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

const Subscriptions = () => {
  const location = useLocation();

  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);

  const [upcomingDeliveries, setUpcomingDeliveries] = useState<
    Record<number, SubscriptionDelivery[]>
  >({});

  const [deliveryHistory, setDeliveryHistory] = useState<
    Record<number, SubscriptionDelivery[]>
  >({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(
    (location.state as { message?: string } | null)?.message || ""
  );

  const [actionId, setActionId] = useState<number | null>(null);
  const [skipActionKey, setSkipActionKey] = useState<string | null>(null);

  // Edit state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [editForm, setEditForm] = useState<EditForm | null>(null);
  const [loadingAddresses, setLoadingAddresses] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  // --------------------------------------------------
  // LOAD SUBSCRIPTIONS AND DELIVERY INFORMATION
  // --------------------------------------------------

  const loadSubscriptions = useCallback(async () => {
    setError("");

    try {
      const data = await getMySubscriptions();
      setSubscriptions(data);

      const upcomingMap: Record<number, SubscriptionDelivery[]> = {};
      const historyMap: Record<number, SubscriptionDelivery[]> = {};

      await Promise.all(
        data.map(async (subscription) => {
          const [upcomingResult, historyResult] = await Promise.allSettled([
            getUpcomingDeliveries(subscription.id),
            getDeliveryHistory(subscription.id),
          ]);

          upcomingMap[subscription.id] =
            upcomingResult.status === "fulfilled"
              ? upcomingResult.value
              : [];

          historyMap[subscription.id] =
            historyResult.status === "fulfilled"
              ? historyResult.value
              : [];

          if (upcomingResult.status === "rejected") {
            console.error(
              "Upcoming delivery loading failed:",
              upcomingResult.reason
            );
          }

          if (historyResult.status === "rejected") {
            console.error(
              "Delivery history loading failed:",
              historyResult.reason
            );
          }
        })
      );

      setUpcomingDeliveries(upcomingMap);
      setDeliveryHistory(historyMap);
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

  // --------------------------------------------------
  // LOAD ADDRESSES AND OPEN EDIT FORM
  // --------------------------------------------------

  const openEditForm = async (subscription: Subscription) => {
    setError("");
    setMessage("");
    setLoadingAddresses(true);

    try {
      const savedAddresses = await getAddresses();

      setAddresses(savedAddresses);

      const selectedAddress =
        savedAddresses.find(
          (address) => address.id === subscription.addressId
        ) || savedAddresses.find((address) => address.isDefault);

      if (!selectedAddress && savedAddresses.length === 0) {
        setError(
          "No saved delivery address found. Please add an address to your account first."
        );
        return;
      }

      setEditingId(subscription.id);

      setEditForm({
        quantity: subscription.quantity,
        addressId: selectedAddress?.id ?? savedAddresses[0].id,
        scheduleType: subscription.scheduleType,
        daysOfWeek: [...subscription.daysOfWeek],
      });
    } catch (err: any) {
      console.error("Failed to load customer addresses:", err);
      setError(
        err?.response?.data?.message ||
          "Unable to load your saved addresses."
      );
    } finally {
      setLoadingAddresses(false);
    }
  };

  const closeEditForm = () => {
    setEditingId(null);
    setEditForm(null);
    setAddresses([]);
  };

  // --------------------------------------------------
  // EDIT FORM HANDLERS
  // --------------------------------------------------

  const toggleWeekday = (day: string) => {
    if (!editForm) return;

    const selected = editForm.daysOfWeek.includes(day)
      ? editForm.daysOfWeek.filter((item) => item !== day)
      : [...editForm.daysOfWeek, day];

    setEditForm({
      ...editForm,
      scheduleType: "WEEKLY",
      daysOfWeek: selected,
    });
  };

  const changeSchedule = (scheduleType: SubscriptionSchedule) => {
    if (!editForm) return;

    setEditForm({
      ...editForm,
      scheduleType,
      daysOfWeek:
        scheduleType === "DAILY" ? [] : editForm.daysOfWeek,
    });
  };

  // --------------------------------------------------
  // SAVE EDITED SUBSCRIPTION
  // --------------------------------------------------

  const handleSaveEdit = async (subscriptionId: number) => {
    if (!editForm) return;

    if (!Number.isInteger(editForm.quantity) || editForm.quantity <= 0) {
      setError("Please enter a valid quantity greater than zero.");
      return;
    }

    if (!editForm.addressId) {
      setError("Please select a delivery address.");
      return;
    }

    if (
      editForm.scheduleType !== "DAILY" &&
      editForm.daysOfWeek.length === 0
    ) {
      setError("Please select at least one delivery day.");
      return;
    }

    setSavingEdit(true);
    setError("");
    setMessage("");

    try {
      await updateSubscription(subscriptionId, {
        quantity: editForm.quantity,
        addressId: editForm.addressId,
        scheduleType: editForm.scheduleType,
        daysOfWeek: editForm.daysOfWeek,
      });

      setMessage("Subscription updated successfully.");
      closeEditForm();

      await loadSubscriptions();
    } catch (err: any) {
      console.error("Subscription update failed:", err);
      setError(
        err?.response?.data?.message ||
          "Unable to update this subscription. Please try again."
      );
    } finally {
      setSavingEdit(false);
    }
  };

  // --------------------------------------------------
  // PAUSE / RESUME / CANCEL
  // --------------------------------------------------

  const handleAction = async (
    id: number,
    action: "pause" | "resume" | "cancel"
  ) => {
    if (
      action === "cancel" &&
      !window.confirm(
        "Are you sure you want to cancel this subscription?"
      )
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

  // --------------------------------------------------
  // SKIP DELIVERY
  // --------------------------------------------------

  const handleSkipDelivery = async (
    subscriptionId: number,
    deliveryDate: string
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to skip the delivery scheduled for ${formatDate(
        deliveryDate
      )}?\n\nYou must skip before 10:00 PM IST on the previous day.`
    );

    if (!confirmed) return;

    const key = `${subscriptionId}-${deliveryDate}`;

    setSkipActionKey(key);
    setError("");
    setMessage("");

    try {
      await skipDelivery(subscriptionId, deliveryDate);

      setMessage(
        `Delivery on ${formatDate(deliveryDate)} has been skipped successfully.`
      );

      await loadSubscriptions();
    } catch (err: any) {
      console.error("Skip delivery failed:", err);
      setError(
        err?.response?.data?.message ||
          "Unable to skip this delivery. Please try again."
      );
    } finally {
      setSkipActionKey(null);
    }
  };

  // --------------------------------------------------
  // SUBSCRIPTION STATUS STYLE
  // --------------------------------------------------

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

  // --------------------------------------------------
  // LOADING STATE
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="p-20 text-center">
        Loading your subscriptions...
      </div>
    );
  }

  // --------------------------------------------------
  // MAIN PAGE
  // --------------------------------------------------

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      {/* PAGE HEADER */}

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

      {/* SUCCESS MESSAGE */}

      {message && (
        <div className="mt-6 flex items-start gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-800">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <p>{message}</p>
        </div>
      )}

      {/* ERROR MESSAGE */}

      {error && (
        <div className="mt-6 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* EMPTY STATE */}

      {subscriptions.length === 0 ? (
        <div className="mt-10 rounded-2xl border bg-white px-6 py-16 text-center">
          <CalendarDays
            size={42}
            className="mx-auto text-gray-400"
          />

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
        <div className="mt-8 grid gap-6">
          {subscriptions.map((subscription) => {
            const upcoming =
              upcomingDeliveries[subscription.id] || [];

            const history =
              deliveryHistory[subscription.id] || [];

            const isEditing = editingId === subscription.id;

            return (
              <article
                key={subscription.id}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                {/* SUBSCRIPTION HEADER */}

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

                {/* SUBSCRIPTION DETAILS */}

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <p className="text-xs text-gray-500">
                      Quantity per delivery
                    </p>
                    <p className="mt-1 font-semibold">
                      {subscription.quantity} {subscription.unit}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Schedule
                    </p>
                    <p className="mt-1 font-semibold">
                      {subscription.scheduleType}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Start date
                    </p>
                    <p className="mt-1 font-semibold">
                      {formatDate(subscription.startDate)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      End date
                    </p>
                    <p className="mt-1 font-semibold">
                      {subscription.endDate
                        ? formatDate(subscription.endDate)
                        : "No end date"}
                    </p>
                  </div>

                  {subscription.daysOfWeek.length > 0 && (
                    <div className="sm:col-span-2">
                      <p className="text-xs text-gray-500">
                        Delivery days
                      </p>
                      <p className="mt-1 font-semibold">
                        {subscription.daysOfWeek.map(formatDay).join(", ")}
                      </p>
                    </div>
                  )}

                  <div className="sm:col-span-2 lg:col-span-3">
                    <p className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin size={14} />
                      Delivery address
                    </p>
                    <p className="mt-1 font-medium text-gray-800">
                      {subscription.deliveryAddress}
                    </p>
                  </div>
                </div>

                {/* SUBSCRIPTION ACTIONS */}

                {subscription.status !== "CANCELLED" && (
                  <div className="mt-6 flex flex-wrap gap-3 border-t pt-5">
                    <button
                      disabled={loadingAddresses || isEditing}
                      onClick={() => openEditForm(subscription)}
                      className="flex items-center gap-2 rounded-lg border border-blue-500 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50 disabled:opacity-50"
                    >
                      <Pencil size={16} />
                      Edit Subscription
                    </button>

                    {subscription.status === "ACTIVE" ? (
                      <button
                        disabled={actionId === subscription.id}
                        onClick={() =>
                          handleAction(subscription.id, "pause")
                        }
                        className="flex items-center gap-2 rounded-lg border border-amber-500 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50 disabled:opacity-50"
                      >
                        <Pause size={16} />
                        {actionId === subscription.id
                          ? "Please wait..."
                          : "Pause"}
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
                        {actionId === subscription.id
                          ? "Please wait..."
                          : "Resume"}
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

                {/* EDIT SUBSCRIPTION FORM */}

                {isEditing && editForm && (
                  <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/40 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-bold text-gray-900">
                        Edit Subscription
                      </h3>

                      <button
                        onClick={closeEditForm}
                        disabled={savingEdit}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                        aria-label="Close edit form"
                      >
                        <X size={19} />
                      </button>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      {/* QUANTITY */}

                      <div>
                        <label
                          htmlFor={`quantity-${subscription.id}`}
                          className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                          Quantity per delivery
                        </label>

                        <input
                          id={`quantity-${subscription.id}`}
                          type="number"
                          min="1"
                          step="1"
                          value={editForm.quantity}
                          onChange={(event) =>
                            setEditForm({
                              ...editForm,
                              quantity: Number(event.target.value),
                            })
                          }
                          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                        />

                        <p className="mt-1 text-xs text-gray-500">
                          Unit: {subscription.unit}
                        </p>
                      </div>

                      {/* DELIVERY ADDRESS */}

                      <div>
                        <label
                          htmlFor={`address-${subscription.id}`}
                          className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                          Delivery address
                        </label>

                        {loadingAddresses ? (
                          <p className="rounded-xl border bg-white p-3 text-sm text-gray-500">
                            Loading saved addresses...
                          </p>
                        ) : (
                          <select
                            id={`address-${subscription.id}`}
                            value={editForm.addressId}
                            onChange={(event) =>
                              setEditForm({
                                ...editForm,
                                addressId: Number(event.target.value),
                              })
                            }
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                          >
                            {addresses.map((address) => (
                              <option
                                key={address.id}
                                value={address.id}
                              >
                                {address.addressLine}, {address.city}
                                {address.isDefault ? " (Default)" : ""}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>

                      {/* SCHEDULE TYPE */}

                      <div className="sm:col-span-2">
                        <p className="mb-3 text-sm font-semibold text-gray-700">
                          Delivery schedule
                        </p>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <button
                            type="button"
                            onClick={() => changeSchedule("DAILY")}
                            className={`rounded-xl border p-4 text-left ${
                              editForm.scheduleType === "DAILY"
                                ? "border-green-600 bg-green-50"
                                : "border-gray-200 bg-white"
                            }`}
                          >
                            <p className="font-semibold text-gray-900">
                              Daily
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              Deliver every day.
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => changeSchedule("WEEKLY")}
                            className={`rounded-xl border p-4 text-left ${
                              editForm.scheduleType !== "DAILY"
                                ? "border-green-600 bg-green-50"
                                : "border-gray-200 bg-white"
                            }`}
                          >
                            <p className="font-semibold text-gray-900">
                              Selected weekdays
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              Choose the days you need delivery.
                            </p>
                          </button>
                        </div>
                      </div>

                      {/* WEEKDAY SELECTION */}

                      {editForm.scheduleType !== "DAILY" && (
                        <div className="sm:col-span-2">
                          <p className="mb-3 text-sm font-semibold text-gray-700">
                            Select delivery days
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {WEEKDAYS.map((day) => {
                              const selected =
                                editForm.daysOfWeek.includes(day);

                              return (
                                <button
                                  type="button"
                                  key={day}
                                  onClick={() => toggleWeekday(day)}
                                  className={`rounded-lg border px-3 py-2 text-sm font-medium ${
                                    selected
                                      ? "border-green-700 bg-green-700 text-white"
                                      : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                                  }`}
                                >
                                  {formatDay(day)}
                                </button>
                              );
                            })}
                          </div>

                          {editForm.daysOfWeek.length === 0 && (
                            <p className="mt-2 text-xs text-red-600">
                              Select at least one delivery day.
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* EDIT ACTION BUTTONS */}

                    <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-blue-100 pt-5">
                      <button
                        type="button"
                        onClick={closeEditForm}
                        disabled={savingEdit}
                        className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleSaveEdit(subscription.id)
                        }
                        disabled={savingEdit || loadingAddresses}
                        className="flex items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Save size={16} />
                        {savingEdit ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  </div>
                )}

                {/* UPCOMING DELIVERIES */}

                <div className="mt-7 border-t pt-6">
                  <div className="flex items-center gap-2">
                    <CalendarDays
                      size={20}
                      className="text-green-700"
                    />
                    <h3 className="text-lg font-bold text-gray-900">
                      Upcoming Deliveries
                    </h3>
                  </div>

                  <p className="mt-1 text-sm text-gray-500">
                    Your scheduled delivery dates for the next 7 days.
                  </p>

                  {subscription.status !== "ACTIVE" ? (
                    <p className="mt-4 rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                      Upcoming deliveries are unavailable while this
                      subscription is {subscription.status.toLowerCase()}.
                    </p>
                  ) : upcoming.length === 0 ? (
                    <p className="mt-4 rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                      No upcoming deliveries found for the next 7 days.
                    </p>
                  ) : (
                    <div className="mt-4 grid gap-3">
                      {upcoming.map((delivery) => {
                        const key = `${subscription.id}-${delivery.deliveryDate}`;

                        return (
                          <div
                            key={key}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-100 p-4"
                          >
                            <div className="flex items-start gap-3">
                              <div className="rounded-lg bg-green-50 p-3">
                                <Package
                                  size={20}
                                  className="text-green-700"
                                />
                              </div>

                              <div>
                                <p className="font-semibold text-gray-900">
                                  {formatDate(delivery.deliveryDate)}
                                </p>

                                <p className="mt-1 text-sm text-gray-500">
                                  {delivery.quantity} {delivery.unit}{" "}
                                  {delivery.productName}
                                </p>

                                <span
                                  className={`mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${deliveryStatusStyle(
                                    delivery.status
                                  )}`}
                                >
                                  {formatStatus(delivery.status)}
                                </span>
                              </div>
                            </div>

                            <button
                              disabled={skipActionKey === key}
                              onClick={() =>
                                handleSkipDelivery(
                                  subscription.id,
                                  delivery.deliveryDate
                                )
                              }
                              className="flex items-center gap-2 rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <SkipForward size={16} />
                              {skipActionKey === key
                                ? "Please wait..."
                                : "Skip Delivery"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {subscription.status === "ACTIVE" && (
                    <p className="mt-3 flex items-start gap-2 text-xs text-amber-700">
                      <Clock size={15} className="mt-0.5 shrink-0" />
                      Skip a delivery before 10:00 PM IST on the
                      previous day. Requests after the cutoff will
                      be rejected.
                    </p>
                  )}
                </div>

                {/* DELIVERY HISTORY */}

                <div className="mt-7 border-t pt-6">
                  <div className="flex items-center gap-2">
                    <History
                      size={20}
                      className="text-green-700"
                    />
                    <h3 className="text-lg font-bold text-gray-900">
                      Delivery History
                    </h3>
                  </div>

                  <p className="mt-1 text-sm text-gray-500">
                    Previous delivery records for this subscription.
                  </p>

                  {history.length === 0 ? (
                    <p className="mt-4 rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                      No delivery history available yet.
                    </p>
                  ) : (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full min-w-[560px] text-left text-sm">
                        <thead>
                          <tr className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                            <th className="px-4 py-3 font-semibold">
                              Delivery Date
                            </th>
                            <th className="px-4 py-3 font-semibold">
                              Quantity
                            </th>
                            <th className="px-4 py-3 font-semibold">
                              Status
                            </th>
                            <th className="px-4 py-3 font-semibold">
                              Order
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {history.map((delivery) => (
                            <tr
                              key={
                                delivery.deliveryId ??
                                `${subscription.id}-${delivery.deliveryDate}`
                              }
                              className="border-b last:border-0"
                            >
                              <td className="px-4 py-3 font-medium text-gray-800">
                                {formatDate(delivery.deliveryDate)}
                              </td>

                              <td className="px-4 py-3 text-gray-600">
                                {delivery.quantity} {delivery.unit}
                              </td>

                              <td className="px-4 py-3">
                                <span
                                  className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${deliveryStatusStyle(
                                    delivery.status
                                  )}`}
                                >
                                  {formatStatus(delivery.status)}
                                </span>

                                {delivery.failureReason && (
                                  <p className="mt-1 max-w-[220px] text-xs text-red-600">
                                    {delivery.failureReason}
                                  </p>
                                )}
                              </td>

                              <td className="px-4 py-3 text-gray-600">
                                {delivery.orderId
                                  ? `#${delivery.orderId}`
                                  : "—"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* REFRESH */}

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