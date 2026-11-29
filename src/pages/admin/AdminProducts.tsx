import { useEffect, useState } from "react";
import { Package, RefreshCw, Search } from "lucide-react";
import api from "../../services/api";

interface Product {
  id: number;
  name: string;
  sku?: string;
  price: number;
  discountPrice?: number;
  stockQuantity?: number;
  unit?: string;
  active?: boolean;
}

const AdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/products");
      const data = response.data;
      setProducts(Array.isArray(data) ? data : data.content || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku || ""}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-700">INVENTORY MANAGEMENT</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Products</h1>
          <p className="mt-2 text-sm text-slate-500">Review products and inventory information.</p>
        </div>

        <button onClick={loadProducts} className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 text-sm">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="mb-5 rounded-xl border bg-white p-5">
        <Package className="mb-3 text-emerald-600" size={22} />
        <p className="text-sm text-slate-500">Products loaded</p>
        <p className="mt-2 text-2xl font-bold">{products.length}</p>
      </div>

      {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products by name or SKU..."
          className="w-full rounded-lg border bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
        />
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <p className="p-8 text-center text-slate-500">No products found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">SKU</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="p-4 font-semibold text-slate-800">{product.name}</td>
                    <td className="p-4 text-slate-500">{product.sku || "—"}</td>
                    <td className="p-4">₹{Number(product.discountPrice || product.price).toFixed(2)}</td>
                    <td className="p-4">{product.stockQuantity ?? "—"} {product.unit || ""}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${product.active === false ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}`}>
                        {product.active === false ? "Inactive" : "Active"}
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

export default AdminProducts;