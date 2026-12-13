import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CalendarDays, MapPin } from "lucide-react";

import { getProductById } from "../services/productService";
import { getAddresses, type CustomerAddress } from "../services/customerService";
import {
  createSubscription,
  type SubscriptionSchedule,
} from "../services/subscriptionService";
import type { Product } from "../types";

const weekdays = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

const today = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const Subscribe = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [addressId, setAddressId] = useState<number | "">("");
  const [scheduleType, setScheduleType] =
    useState<SubscriptionSchedule>("DAILY");
  const [daysOfWeek, setDaysOfWeek] = useState<string[]>([]);
  const [startDate, setStartDate] = useState(today());
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!productId || !Number.isInteger(Number(productId))) {
          setError("Invalid product.");
          return;
        }

        const [productData, addressData] = await Promise.all([
          getProductById(Number(productId)),
          getAddresses(),
        ]);

        setProduct(productData);
        setAddresses(addressData);

        const defaultAddress = addressData.find((address) => address.isDefault);
        if (defaultAddress) {
          setAddressId(defaultAddress.id);
        } else if (addressData.length > 0) {
          setAddressId(addressData[0].id);
        }
      } catch (err) {
        console.error("Failed to load subscription details:", err);
        setError("Unable to load product or delivery addresses.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [productId]);

  const toggleWeekday = (day: string) => {
    setDaysOfWeek((previous) =>
      previous.includes(day)
        ? previous.filter((item) => item !== day)
        : [...previous, day]
    );
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    if (!product || addressId === "") {
      setError("Please select a delivery address.");
      return;
    }

    if (scheduleType !== "DAILY" && daysOfWeek.length === 0) {
      setError("Please select at least one delivery day.");
      return;
    }

    if (endDate && endDate < startDate) {
      setError("End date cannot be earlier than the start date.");
      return;
    }

    setSaving(true);

    try {
      await createSubscription({
        productId: product.id,
        addressId: Number(addressId),
        quantity,
        scheduleType,
        daysOfWeek: scheduleType === "DAILY" ? [] : daysOfWeek,
        startDate,
        ...(endDate ? { endDate } : {}),
      });

      navigate("/my-subscriptions", {
        state: { message: "Your subscription was created successfully." },
      });
    } catch (err: any) {
      console.error("Subscription creation failed:", err);
      setError(
        err?.response?.data?.message ||
        "Unable to create subscription. Please check your details and try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-20 text-center">Loading subscription details...</div>;
  }

  if (error && !product) {
    return <div className="p-20 text-center text-red-600">{error}</div>;
  }

  if (!product) {
    return <div className="p-20 text-center">Product not found.</div>;
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="mb-8">
        <p className="flex items-center gap-2 text-sm font-semibold text-green-700">
          <CalendarDays size={18} />
          DAYBASKET RECURRING DELIVERY
        </p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Subscribe to a Product
        </h1>
        <p className="mt-2 text-gray-500">
          Schedule regular deliveries and manage them from your account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        <section className="rounded-2xl border bg-white p-6">
          <h2 className="text-lg font-semibold">Selected Product</h2>

          <div className="mt-4 flex items-center gap-4">
            <img
              src={product.imageUrls?.[0] || "https://placehold.co/120x120"}
              alt={product.name}
              className="h-24 w-24 rounded-xl bg-gray-50 object-cover"
            />
            <div>
              <h3 className="font-semibold">{product.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{product.unit}</p>
              <p className="mt-2 font-bold text-green-700">
                ₹{Number(product.finalPrice).toFixed(2)}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Available stock: {product.stockQuantity}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium">
              Quantity per delivery
            </label>
            <input
              type="number"
              min="1"
              max={product.stockQuantity}
              value={quantity}
              onChange={(event) =>
                setQuantity(Math.max(1, Number(event.target.value)))
              }
              required
              className="w-full rounded-lg border p-3"
            />
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-6">
          <h2 className="text-lg font-semibold">Delivery Schedule</h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {(["DAILY", "WEEKLY", "CUSTOM"] as SubscriptionSchedule[]).map(
              (schedule) => (
                <button
                  key={schedule}
                  type="button"
                  onClick={() => {
                    setScheduleType(schedule);
                    setDaysOfWeek([]);
                  }}
                  className={`rounded-xl border p-4 text-sm font-semibold transition ${
                    scheduleType === schedule
                      ? "border-green-700 bg-green-50 text-green-800"
                      : "border-gray-200 hover:border-green-500"
                  }`}
                >
                  {schedule === "DAILY"
                    ? "Every Day"
                    : schedule === "WEEKLY"
                    ? "Weekly"
                    : "Custom Days"}
                </button>
              )
            )}
          </div>

          {scheduleType !== "DAILY" && (
            <div className="mt-6">
              <p className="mb-3 text-sm font-medium">
                Select delivery days
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {weekdays.map((day) => (
                  <label
                    key={day}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm ${
                      daysOfWeek.includes(day)
                        ? "border-green-700 bg-green-50 text-green-800"
                        : "border-gray-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={daysOfWeek.includes(day)}
                      onChange={() => toggleWeekday(day)}
                      className="accent-green-700"
                    />
                    {day.charAt(0) + day.slice(1).toLowerCase()}
                  </label>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="rounded-2xl border bg-white p-6">
          <h2 className="text-lg font-semibold">Delivery Address</h2>

          {addresses.length === 0 ? (
            <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
              You haven't saved any delivery addresses.
              <button
                type="button"
                onClick={() => navigate("/account")}
                className="ml-1 font-semibold underline"
              >
                Add an address
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {addresses.map((address) => (
                <label
                  key={address.id}
                  className={`flex cursor-pointer gap-3 rounded-xl border p-4 ${
                    addressId === address.id
                      ? "border-green-700 bg-green-50"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryAddress"
                    checked={addressId === address.id}
                    onChange={() => setAddressId(address.id)}
                    className="mt-1 accent-green-700"
                  />
                  <div>
                    <p className="flex items-center gap-2 font-medium">
                      <MapPin size={16} />
                      {address.addressLine}
                      {address.isDefault && (
                        <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
                          Default
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {address.city}, {address.state} - {address.pincode}
                    </p>
                    {address.landmark && (
                      <p className="mt-1 text-xs text-gray-500">
                        Landmark: {address.landmark}
                      </p>
                    )}
                  </div>
                </label>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => navigate("/account")}
            className="mt-4 text-sm font-semibold text-green-700 hover:underline"
          >
            + Manage addresses
          </button>
        </section>

        <section className="rounded-2xl border bg-white p-6">
          <h2 className="text-lg font-semibold">Subscription Duration</h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Start date
              </label>
              <input
                type="date"
                min={today()}
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                required
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                End date (optional)
              </label>
              <input
                type="date"
                min={startDate}
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
                className="w-full rounded-lg border p-3"
              />
            </div>
          </div>

          <p className="mt-3 text-xs text-gray-500">
            Leave the end date empty if you want the subscription to continue
            until you pause or cancel it.
          </p>
        </section>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={
            saving ||
            addresses.length === 0 ||
            !product.stockQuantity ||
            quantity > product.stockQuantity
          }
          className="w-full rounded-xl bg-green-700 px-6 py-4 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {saving ? "Creating Subscription..." : "Create Subscription"}
        </button>

        <p className="text-center text-xs text-gray-500">
          Payment method: Cash on Delivery (COD) for generated deliveries.
        </p>
      </form>
    </div>
  );
};

export default Subscribe;