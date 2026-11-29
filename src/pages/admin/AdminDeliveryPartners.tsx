import { useEffect, useState } from "react";
import { RefreshCw, UserPlus } from "lucide-react";
import api from "../../services/api";

interface Partner {
  userid: number;
  fullname: string;
  email: string;
  phone: string;
  active: boolean;
  registeredat: string;
  assignedcustomers?: number;
}

const AdminDeliveryPartners = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const loadPartners = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/admin/delivery/partners");
      setPartners(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to load delivery partners.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPartners();
  }, []);

  const createPartner = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      setError("");
      setMessage("");

      await api.post("/admin/delivery/partners", form);

      setMessage("Delivery partner created successfully.");
      setForm({ fullName: "", email: "", phone: "", password: "" });
      await loadPartners();
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to create delivery partner.");
    }
  };

  const toggleStatus = async (partner: Partner) => {
    try {
      setError("");
      setMessage("");

      await api.patch(
        `/admin/delivery/partners/${partner.userid}/status`,
        null,
        { params: { active: !partner.active } }
      );

      setMessage("Delivery partner status updated.");
      await loadPartners();
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to update partner status.");
    }
  };

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-700">DELIVERY MANAGEMENT</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Delivery Partners</h1>
          <p className="mt-2 text-sm text-slate-500">
            Create accounts and manage delivery partner availability.
          </p>
        </div>
        <button onClick={loadPartners} className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 text-sm">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {message && <p className="mb-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
      {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="mb-7 rounded-xl border bg-white p-6">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold">
          <UserPlus size={20} className="text-emerald-600" /> Create Delivery Partner
        </h2>

        <form onSubmit={createPartner} className="grid gap-4 md:grid-cols-2">
          <input required placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="rounded-lg border p-3 text-sm" />
          <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-lg border p-3 text-sm" />
          <input required placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-lg border p-3 text-sm" />
          <input required type="password" minLength={8} placeholder="Temporary password (min. 8 characters)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="rounded-lg border p-3 text-sm" />

          <button type="submit" className="rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 md:col-span-2">
            Create Partner
          </button>
        </form>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="border-b p-5">
          <h2 className="font-semibold text-slate-900">Registered Delivery Partners ({partners.length})</h2>
        </div>

        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading partners...</p>
        ) : partners.length === 0 ? (
          <p className="p-8 text-center text-slate-500">No delivery partners registered yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4">Partner</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Customers</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {partners.map((partner) => (
                  <tr key={partner.userid}>
                    <td className="p-4">
                      <p className="font-semibold text-slate-800">{partner.fullname}</p>
                      <p className="text-xs text-slate-500">{partner.email}</p>
                    </td>
                    <td className="p-4">{partner.phone}</td>
                    <td className="p-4">{partner.assignedcustomers ?? 0}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${partner.active ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                        {partner.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="p-4">
                      <button onClick={() => toggleStatus(partner)} className="text-sm font-semibold text-emerald-700 hover:underline">
                        {partner.active ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDeliveryPartners;