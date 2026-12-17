import { Link } from "react-router-dom";
import {
  ShoppingBasket,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-20 bg-[#143D28] text-[#F5EBD7]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2 text-white">
            <div className="rounded-xl bg-white/10 p-2">
              <ShoppingBasket size={26} className="text-[#F9C66B]" />
            </div>
            <span className="text-2xl font-bold">DayBasket</span>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[#D4E2D5]">
            Your everyday essentials, delivered with care. Shop fresh
            groceries and household essentials with ease.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-semibold text-white">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/" className="transition hover:text-[#F9C66B]">
              Home
            </Link>
            <Link to="/products" className="transition hover:text-[#F9C66B]">
              Shop Products
            </Link>
            <Link to="/cart" className="transition hover:text-[#F9C66B]">
              Shopping Cart
            </Link>
            <Link to="/my-orders" className="transition hover:text-[#F9C66B]">
              My Orders
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-semibold text-white">My Account</h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link to="/login" className="transition hover:text-[#F9C66B]">
              Login
            </Link>
            <Link to="/register" className="transition hover:text-[#F9C66B]">
              Create Account
            </Link>
            <Link to="/account" className="transition hover:text-[#F9C66B]">
              My Profile
            </Link>
            <Link
              to="/my-subscriptions"
              className="transition hover:text-[#F9C66B]"
            >
              My Subscriptions
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-semibold text-white">Contact</h3>
          <div className="flex flex-col gap-4 text-sm text-[#D4E2D5]">
            <p className="flex items-center gap-3">
              <Mail size={17} className="shrink-0 text-[#F9C66B]" />
              support@daybasket.com
            </p>
            <p className="flex items-center gap-3">
              <Phone size={17} className="shrink-0 text-[#F9C66B]" />
              Customer Support
            </p>
            <p className="flex items-center gap-3">
              <MapPin size={17} className="shrink-0 text-[#F9C66B]" />
              Local doorstep delivery
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 px-5 py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-xs text-[#D4E2D5]">
          <p>
            © {new Date().getFullYear()} DayBasket. All rights reserved.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 transition hover:text-[#F9C66B]"
          >
            Explore Products
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;