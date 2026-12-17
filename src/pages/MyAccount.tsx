import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  UserRound,
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Star,
} from "lucide-react";
import {
  addAddress,
  deleteAddress,
  getAddresses,
  setDefaultAddress,
  updateAddress,
  type CustomerAddress,
  type CustomerAddressRequest,
} from "../services/customerService";

const emptyForm: CustomerAddressRequest = {
  addressLine: "",
  city: "",
  state: "",
  pincode: "",
  landmark: "",
  isDefault: false,
};

const MyAccount = () => {
  const { user } = useAuth();

  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [form, setForm] = useState<CustomerAddressRequest>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  const loadAddresses = async () => {
    try {
      const data = await getAddresses();
      setAddresses(data);
    } catch (error) {
      console.error("Failed to load addresses:", error);
      setMessage("Unable to load addresses. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      if (editingId !== null) {
        await updateAddress(editingId, form);
        setMessage("Address updated successfully.");
      } else {
        await addAddress(form);
        setMessage("Address added successfully.");
      }

      setMessageType("success");
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      await loadAddresses();
    } catch (error) {
      console.error("Address save failed:", error);
      setMessage("Unable to save address. Please check your details.");
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (address: CustomerAddress) => {
    setForm({
      addressLine: address.addressLine,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      landmark: address.landmark || "",
      isDefault: address.isDefault,
    });

    setEditingId(address.id);
    setShowForm(true);
    setMessage("");
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this address?")) {
      return;
    }

    try {
      await deleteAddress(id);
      setMessage("Address deleted successfully.");
      setMessageType("success");
      await loadAddresses();
    } catch (error) {
      console.error("Address deletion failed:", error);
      setMessage("Unable to delete address.");
      setMessageType("error");
    }
  };

  const handleDefault = async (id: number) => {
    try {
      await setDefaultAddress(id);
      setMessage("Default address updated.");
      setMessageType("success");
      await loadAddresses();
    } catch (error) {
      console.error("Default address update failed:", error);
      setMessage("Unable to update default address.");
      setMessageType("error");
    }
  };

  const cancelForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-[60vh] bg-[#FFF9ED]">
      <div className="mx-auto max-w-4xl px-5 py-12 md:px-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#E8F2DF] p-3 text-[#166534]">
            <UserRound size={25} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-[#1F2937]">
              My Account
            </h1>
            <p className="mt-1 text-sm text-[#647067]">
              Manage your profile and delivery addresses.
            </p>
          </div>
        </div>

        <section className="mt-8 rounded-2xl border border-[#E8DFC9] bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-xl font-bold text-[#1F2937]">
            Personal Information
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-[#647067]">Name</p>
              <p className="mt-1 font-semibold text-[#1F2937]">
                {user?.fullName}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#647067]">Email</p>
              <p className="mt-1 font-semibold text-[#1F2937]">
                {user?.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#647067]">Account Role</p>
              <p className="mt-1 font-semibold text-[#1F2937]">
                {user?.role}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#E8DFC9] bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <MapPin className="text-[#166534]" size={23} />
              <h2 className="text-xl font-bold text-[#1F2937]">
                Delivery Addresses
              </h2>
            </div>

            <button
              onClick={() => {
                cancelForm();
                setShowForm(true);
                setMessage("");
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#166534] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#14532D]"
            >
              <Plus size={17} />
              Add Address
            </button>
          </div>

          {message && (
            <p
              role="status"
              className={`mt-5 rounded-xl p-3 text-sm ${
                messageType === "success"
                  ? "bg-[#E8F2DF] text-[#166534]"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </p>
          )}

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="mt-6 rounded-xl border border-[#E8DFC9] bg-[#FFFDF8] p-5"
            >
              <h3 className="font-semibold text-[#1F2937]">
                {editingId !== null ? "Edit Address" : "New Address"}
              </h3>

              <input
                name="addressLine"
                value={form.addressLine}
                onChange={handleChange}
                placeholder="House number, street and area"
                required
                maxLength={255}
                className="mt-4 w-full rounded-xl border border-[#E8DFC9] bg-white p-3 outline-none focus:border-[#166534]"
              />

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="City"
                  required
                  maxLength={100}
                  className="rounded-xl border border-[#E8DFC9] bg-white p-3 outline-none focus:border-[#166534]"
                />

                <input
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="State"
                  required
                  maxLength={100}
                  className="rounded-xl border border-[#E8DFC9] bg-white p-3 outline-none focus:border-[#166534]"
                />

                <input
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="Pincode"
                  required
                  maxLength={10}
                  className="rounded-xl border border-[#E8DFC9] bg-white p-3 outline-none focus:border-[#166534]"
                />

                <input
                  name="landmark"
                  value={form.landmark}
                  onChange={handleChange}
                  placeholder="Landmark (optional)"
                  maxLength={150}
                  className="rounded-xl border border-[#E8DFC9] bg-white p-3 outline-none focus:border-[#166534]"
                />
              </div>

              <label className="mt-4 flex items-center gap-2 text-sm text-[#1F2937]">
                <input
                  type="checkbox"
                  checked={form.isDefault}
                  onChange={(e) =>
                    setForm((previous) => ({
                      ...previous,
                      isDefault: e.target.checked,
                    }))
                  }
                  className="accent-[#166534]"
                />
                Set as default address
              </label>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-[#166534] px-6 py-2.5 font-semibold text-white hover:bg-[#14532D] disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId !== null
                      ? "Update Address"
                      : "Save Address"}
                </button>

                <button
                  type="button"
                  onClick={cancelForm}
                  className="rounded-xl border border-[#E8DFC9] px-6 py-2.5 font-semibold text-[#647067] hover:bg-[#F5EBD7]"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 space-y-4">
            {loading ? (
              <p className="text-sm text-[#647067]">
                Loading addresses...
              </p>
            ) : addresses.length === 0 ? (
              <div className="rounded-xl bg-[#FFF9ED] p-8 text-center">
                <MapPin className="mx-auto text-[#166534]" size={32} />
                <p className="mt-3 font-semibold text-[#1F2937]">
                  No delivery addresses yet
                </p>
                <p className="mt-1 text-sm text-[#647067]">
                  Add an address to make your deliveries easier.
                </p>
              </div>
            ) : (
              addresses.map((address) => (
                <div
                  key={address.id}
                  className="rounded-xl border border-[#E8DFC9] p-5"
                >
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[#1F2937]">
                        {address.addressLine}
                      </p>

                      <p className="mt-1 text-sm text-[#647067]">
                        {address.city}, {address.state} - {address.pincode}
                      </p>

                      {address.landmark && (
                        <p className="mt-1 text-sm text-[#647067]">
                          Landmark: {address.landmark}
                        </p>
                      )}
                    </div>

                    {address.isDefault && (
                      <span className="flex h-fit items-center gap-1 rounded-full bg-[#E8F2DF] px-3 py-1 text-xs font-semibold text-[#166534]">
                        <Star size={12} fill="currentColor" />
                        Default
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 text-sm">
                    {!address.isDefault && (
                      <button
                        onClick={() => handleDefault(address.id)}
                        className="font-medium text-[#166534] hover:underline"
                      >
                        Set as Default
                      </button>
                    )}

                    <button
                      onClick={() => handleEdit(address)}
                      className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(address.id)}
                      className="inline-flex items-center gap-1 font-medium text-red-600 hover:underline"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default MyAccount;