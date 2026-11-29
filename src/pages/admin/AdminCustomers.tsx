import { useEffect, useState } from "react";
import { RefreshCw, Users, Search } from "lucide-react";
import api from "../../services/api";

interface Customer {
  customerId?: number;
  id?: number;
  fullName?: string;
  fullname?: string;
  name?: string;
  email: string;
  phone?: string;
  active?: boolean;
}

const AdminCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadCustomers = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/admin/customers");
      setCustomers(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const filteredCustomers = customers.filter((customer) =>
    `${customer.fullName || customer.fullname || customer.name || ""} ${customer.email} ${customer.phone || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-700">CUSTOMER MANAGEMENT</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Customers</h1>
          <p className="mt-2 text-sm text-slate-500">View registered DayBasket customers.</p>
        </div>

        <button onClick={loadCustomers} className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 text-sm">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="mb-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-white p-5">
          <Users className="mb-3 text-emerald-600" size={22} />
          <p className="text-sm text-slate-500">Total customers loaded</p>
          <p className="mt-2 text-2xl font-bold">{customers.length}</p>
        </div>
      </div>

      {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="mb-5 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by customer name, email or phone..."
          className="w-full rounded-lg border bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
        />
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading customers...</p>
        ) : filteredCustomers.length === 0 ? (
          <p className="p-8 text-center text-slate-500">No customers found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredCustomers.map((customer, index) => (
                  <tr key={customer.customerId ?? customer.id ?? index}>
                    <td className="p-4 font-semibold text-slate-800">
                      {customer.fullName || customer.fullname || customer.name || "Customer"}
                    </td>
                    <td className="p-4 text-slate-600">{customer.email}</td>
                    <td className="p-4 text-slate-600">{customer.phone || "—"}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${customer.active === false ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}>
                        {customer.active === false ? "Inactive" : "Active"}
                      </span>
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

export default AdminCustomers;