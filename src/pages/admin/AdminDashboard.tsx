import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Package,
  Users,
  Truck,
  ArrowRight,
} from "lucide-react";

const sections = [
  {
    title: "Manage Orders",
    description: "View customer orders, update order status and assign delivery partners.",
    path: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    title: "Manage Products",
    description: "View and manage products available in DayBasket.",
    path: "/admin/products",
    icon: Package,
  },
  {
    title: "Manage Customers",
    description: "View customer information and account details.",
    path: "/admin/customers",
    icon: Users,
  },
  {
    title: "Delivery Partners",
    description: "Create delivery partners and manage their assignments.",
    path: "/admin/delivery-partners",
    icon: Truck,
  },
];

const AdminDashboard = () => {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <p className="text-sm font-medium text-emerald-700">
          DAYBASKET ADMINISTRATION
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Dashboard
        </h1>
        <p className="mt-2 text-slate-500">
          Manage your grocery store operations from one place.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <Link
              key={section.path}
              to={section.path}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Icon size={24} />
              </div>

              <h2 className="text-lg font-semibold text-slate-900">
                {section.title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {section.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-700">
                Open section
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default AdminDashboard;