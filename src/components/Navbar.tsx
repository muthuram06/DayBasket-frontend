import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBasket,
  ShoppingCart,
  UserRound,
  LogOut,
  Search,
  Menu,
  X,
  CalendarDays,
  Package,
} from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = search.trim();
    if (!query) return;

    navigate(`/products?search=${encodeURIComponent(query)}`);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative flex items-center gap-1.5 whitespace-nowrap py-2 text-sm font-semibold transition-colors ${
      isActive
        ? "text-[#166534] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#166534]"
        : "text-[#525F55] hover:text-[#166534]"
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
      isActive
        ? "bg-[#E8F2DF] text-[#166534]"
        : "text-[#37443A] hover:bg-[#F5EBD7]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8DCC4] bg-[#FFFDF7]/95 shadow-sm backdrop-blur-xl">
      {/* MAIN NAVBAR */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* BRAND */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="DayBasket home"
        >
          <div className="rounded-xl bg-[#166534] p-2.5 text-white shadow-sm">
            <ShoppingBasket size={24} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold leading-tight tracking-tight text-[#166534] sm:text-2xl">
              DayBasket
            </h1>
            <p className="hidden text-[10px] font-medium tracking-wide text-[#7B8278] sm:block">
              Everyday essentials, simplified
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-5 xl:gap-7 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/products" className={navLinkClass}>
            Shop
          </NavLink>

          <NavLink to="/my-orders" className={navLinkClass}>
            My Orders
          </NavLink>

          {isAuthenticated && (
            <NavLink to="/my-subscriptions" className={navLinkClass}>
              <CalendarDays size={16} />
              Subscriptions
            </NavLink>
          )}
        </nav>

        {/* DESKTOP SEARCH */}
        <form
          onSubmit={handleSearch}
          className="hidden min-w-0 max-w-xs flex-1 items-center rounded-full border border-[#E8DCC4] bg-white px-4 py-2.5 transition focus-within:border-[#166534] focus-within:ring-2 focus-within:ring-[#166534]/10 lg:flex"
        >
          <Search size={18} className="shrink-0 text-[#788278]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search groceries..."
            aria-label="Search groceries"
            className="w-full bg-transparent px-2 text-sm text-[#1F2937] outline-none placeholder:text-[#9AA197]"
          />
          {search.trim() && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="rounded-full p-1 text-[#788278] hover:bg-[#F5EBD7]"
            >
              <X size={14} />
            </button>
          )}
        </form>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/cart"
            className="relative rounded-xl p-2.5 text-[#37443A] transition hover:bg-[#E8F2DF] hover:text-[#166534]"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E9A23B] px-1 text-[10px] font-extrabold text-[#263326] ring-2 ring-[#FFFDF7]">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/account"
                className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold text-[#37443A] transition hover:bg-[#E8F2DF] hover:text-[#166534]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8F2DF] text-[#166534]">
                  <UserRound size={17} />
                </span>
                <span className="max-w-24 truncate">
                  {user?.fullName?.split(" ")[0] || "Account"}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                title="Logout"
                aria-label="Logout"
                className="rounded-xl p-2.5 text-[#647067] transition hover:bg-[#F9E7D0] hover:text-[#A64B28]"
              >
                <LogOut size={19} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-[#166534] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#14532D] hover:shadow-md"
            >
              Login
            </Link>
          )}
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-1 md:hidden">
          <Link
            to="/cart"
            className="relative rounded-xl p-2.5 text-[#166534] transition hover:bg-[#E8F2DF]"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E9A23B] px-1 text-[9px] font-extrabold text-[#263326]">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="rounded-xl p-2.5 text-[#166534] transition hover:bg-[#E8F2DF]"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-[#E8DCC4] bg-[#FFFDF7] px-4 pb-5 pt-4 shadow-lg md:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-4 flex items-center rounded-xl border border-[#E8DCC4] bg-white px-3 py-3 focus-within:border-[#166534] focus-within:ring-2 focus-within:ring-[#166534]/10"
          >
            <Search size={18} className="shrink-0 text-[#788278]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search groceries..."
              aria-label="Search groceries"
              className="ml-2 w-full bg-transparent text-sm text-[#1F2937] outline-none placeholder:text-[#9AA197]"
            />
            {search.trim() && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="p-1 text-[#788278]"
              >
                <X size={15} />
              </button>
            )}
          </form>

          <nav className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              onClick={() => setMenuOpen(false)}
              className={mobileLinkClass}
            >
              <ShoppingBasket size={18} />
              Home
            </NavLink>

            <NavLink
              to="/products"
              onClick={() => setMenuOpen(false)}
              className={mobileLinkClass}
            >
              <Search size={18} />
              Shop Products
            </NavLink>

            <NavLink
              to="/my-orders"
              onClick={() => setMenuOpen(false)}
              className={mobileLinkClass}
            >
              <Package size={18} />
              My Orders
            </NavLink>

            {isAuthenticated && (
              <NavLink
                to="/my-subscriptions"
                onClick={() => setMenuOpen(false)}
                className={mobileLinkClass}
              >
                <CalendarDays size={18} />
                My Subscriptions
              </NavLink>
            )}

            {isAuthenticated && (
              <NavLink
                to="/account"
                onClick={() => setMenuOpen(false)}
                className={mobileLinkClass}
              >
                <UserRound size={18} />
                My Account
              </NavLink>
            )}

            <div className="my-2 border-t border-[#E8DCC4]" />

            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#A64B28] transition hover:bg-[#F9E7D0]"
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="mt-1 rounded-xl bg-[#166534] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#14532D]"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;