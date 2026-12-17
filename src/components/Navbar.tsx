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

    if (!search.trim()) return;

    navigate(`/products?search=${encodeURIComponent(search.trim())}`);
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative flex items-center gap-1.5 text-sm font-semibold transition-colors ${
      isActive
        ? "text-[#166534]"
        : "text-[#525F55] hover:text-[#166534]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8DCC4] bg-[#FFF9ED]/95 shadow-sm backdrop-blur-md">

      {/* DESKTOP NAVBAR */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8">

        {/* BRAND */}
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <div className="rounded-xl bg-[#166534] p-2.5 text-white shadow-sm">
            <ShoppingBasket size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#166534]">
              DayBasket
            </h1>
            <p className="text-[10px] font-medium tracking-wide text-[#7B8278]">
              Everyday essentials, simplified
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-6 lg:gap-7 md:flex">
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
            <NavLink
              to="/my-subscriptions"
              className={navLinkClass}
            >
              <CalendarDays size={17} />
              My Subscriptions
            </NavLink>
          )}
        </nav>

        {/* DESKTOP SEARCH */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-xs flex-1 items-center rounded-full border border-[#E8DCC4] bg-white px-4 py-2.5 transition focus-within:border-[#166534] lg:flex"
        >
          <Search size={18} className="shrink-0 text-[#788278]" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search groceries..."
            className="w-full bg-transparent px-2 text-sm text-[#1F2937] outline-none placeholder:text-[#9AA197]"
          />
        </form>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-5 md:flex">

          {/* CART */}
          <Link
            to="/cart"
            className="relative text-[#37443A] transition hover:text-[#166534]"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={23} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E9A23B] px-1 text-xs font-bold text-[#263326]">
                {cartCount}
              </span>
            )}
          </Link>

          {/* AUTHENTICATED USER */}
          {isAuthenticated ? (
            <>
              <Link
                to="/account"
                className="flex items-center gap-2 text-sm font-semibold text-[#37443A] transition hover:text-[#166534]"
              >
                <UserRound size={19} />
                {user?.fullName?.split(" ")[0]}
              </Link>

              <button
                onClick={handleLogout}
                title="Logout"
                aria-label="Logout"
                className="rounded-lg p-2 text-[#647067] transition hover:bg-[#F9E7D0] hover:text-[#A64B28]"
              >
                <LogOut size={19} />
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-[#166534] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14532D] hover:shadow-md"
            >
              Login
            </Link>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="rounded-lg p-2 text-[#166534] transition hover:bg-[#E8F2DF] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-[#E8DCC4] bg-[#FFF9ED] p-5 shadow-lg md:hidden">

          {/* MOBILE SEARCH */}
          <form
            onSubmit={handleSearch}
            className="mb-5 flex items-center rounded-xl border border-[#E8DCC4] bg-white p-3 focus-within:border-[#166534]"
          >
            <Search size={18} className="text-[#788278]" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="ml-2 w-full bg-transparent text-sm text-[#1F2937] outline-none placeholder:text-[#9AA197]"
            />
          </form>

          {/* MOBILE LINKS */}
          <div className="flex flex-col gap-1 text-sm font-semibold text-[#37443A]">

            <NavLink
              to="/"
              end
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-[#E8F2DF] text-[#166534]"
                    : "hover:bg-[#F5EBD7]"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-[#E8F2DF] text-[#166534]"
                    : "hover:bg-[#F5EBD7]"
                }`
              }
            >
              Shop
            </NavLink>

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-4 py-3 transition hover:bg-[#F5EBD7]"
            >
              Cart ({cartCount})
            </Link>

            <Link
              to="/my-orders"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-4 py-3 transition hover:bg-[#F5EBD7]"
            >
              My Orders
            </Link>

            {isAuthenticated && (
              <>
                <Link
                  to="/account"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-3 transition hover:bg-[#F5EBD7]"
                >
                  My Account
                </Link>

                <Link
                  to="/my-subscriptions"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-3 transition hover:bg-[#F5EBD7]"
                >
                  My Subscriptions
                </Link>
              </>
            )}

            <div className="my-3 border-t border-[#E8DCC4]" />

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg px-4 py-3 text-left text-[#A64B28] transition hover:bg-[#F9E7D0]"
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl bg-[#166534] px-5 py-3 text-center font-bold text-white transition hover:bg-[#14532D]"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;