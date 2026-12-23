import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../services/productService";
import type { Category } from "../types";
import {
  ArrowRight,
  ShoppingBasket,
  Truck,
  ShieldCheck,
  Clock,
  CalendarDays,
  CheckCircle2,
  Leaf,
  PackageCheck,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const categoryImageFallbacks: Record<string, string> = {
  "fruits":
    "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=900&auto=format&fit=crop&q=85",
  "vegetables":
    "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900&auto=format&fit=crop&q=85",
  "dairy-eggs":
    "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=900&auto=format&fit=crop&q=85",
  "rice-grains":
    "https://images.unsplash.com/photo-1704916029292-ec7b5976204c?auto=format&fit=crop&w=900&q=85",
  "meat-poultry":
    "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=900&q=85",
  "fish-seafood":
    "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=900&q=85",
  "bakery":
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
  "beverages":
    "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
  "snacks":
    "https://images.unsplash.com/photo-1621939514649-280e2aa9f2e7?auto=format&fit=crop&w=900&q=85",
};

const getCategoryImage = (category: Category) => {
  if (category.imageUrl?.trim()) return category.imageUrl;

  return (
    categoryImageFallbacks[category.slug] ||
    "https://placehold.co/600x450?text=DayBasket"
  );
};

const benefits = [
  {
    icon: Truck,
    title: "Convenient Delivery",
    description:
      "Get everyday essentials delivered right to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Quality You Can Trust",
    description:
      "Shop confidently with carefully selected everyday products.",
  },
  {
    icon: Clock,
    title: "More Time for You",
    description:
      "Spend less time shopping and more time doing what matters.",
  },
];

const Home = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    let mounted = true;

    getCategories()
      .then((result) => {
        if (mounted) {
          setCategories(
            result.filter((category) => category.isActive)
          );
        }
      })
      .catch((error) => {
        console.error("Unable to load categories:", error);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="overflow-hidden bg-[#FFF9ED] text-[#1F2937]">
      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(249,198,107,0.20),transparent_32%),radial-gradient(circle_at_90%_70%,rgba(22,101,52,0.08),transparent_30%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:py-24">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE8D6] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#166534] shadow-sm sm:text-sm">
              <Sparkles size={15} />
              Your everyday shopping partner
            </span>

            <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#1F2937] sm:text-5xl lg:text-6xl">
              Everyday essentials.
              <span className="mt-2 block text-[#166534]">
                Delivered simply.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#647067] sm:text-lg">
              From fresh groceries to household essentials, find what you need
              for your everyday routine — all in one convenient basket.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#166534] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-green-900/15 transition hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-xl"
              >
                Start Shopping
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/subscriptions"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#166534]/25 bg-white px-7 py-4 text-sm font-bold text-[#166534] transition hover:-translate-y-0.5 hover:border-[#166534] hover:bg-[#E8F2DF]"
              >
                <CalendarDays size={18} />
                Explore Subscriptions
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#647067]">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#166534]" />
                Easy ordering
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#166534]" />
                Everyday essentials
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#166534]" />
                Flexible subscriptions
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#F9C66B]/40 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-[#166534]/15 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border-[7px] border-white bg-[#F5EBD7] shadow-2xl shadow-[#765C35]/15">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&auto=format&fit=crop&q=90"
                alt="Fresh vegetables and groceries"
                className="h-[340px] w-full object-cover sm:h-[450px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/50 bg-[#FFFDF7]/95 p-4 shadow-xl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="rounded-xl bg-[#E8F2DF] p-3 text-[#166534]">
                    <ShoppingBasket size={25} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-bold text-[#1F2937]">
                      Your daily basket, sorted.
                    </p>
                    <p className="mt-1 text-xs text-[#647067] sm:text-sm">
                      All your everyday needs in one place.
                    </p>
                  </div>

                  <CheckCircle2
                    size={23}
                    className="ml-auto shrink-0 text-[#166534]"
                  />
                </div>
              </div>
            </div>

            <div className="absolute -left-3 top-8 hidden rounded-2xl border border-[#E8DCC4] bg-white px-4 py-3 shadow-lg sm:block lg:-left-8">
              <div className="flex items-center gap-2 text-sm font-bold text-[#166534]">
                <Leaf size={17} />
                Fresh choices
              </div>
              <p className="mt-1 text-xs text-[#647067]">
                For everyday living
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK BENEFIT STRIP */}
      <section className="border-y border-[#E8DCC4] bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:px-8 md:grid-cols-3 md:gap-8">
          {[
            {
              icon: Truck,
              title: "Convenient shopping",
              detail: "Order from home",
            },
            {
              icon: ShieldCheck,
              title: "Everyday essentials",
              detail: "Your needs in one place",
            },
            {
              icon: CalendarDays,
              title: "Flexible subscriptions",
              detail: "Manage recurring deliveries",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4">
              <div className="rounded-xl bg-[#E8F2DF] p-3 text-[#166534]">
                <item.icon size={22} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#263326]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-[#788278]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B7791F]">
              Explore DayBasket
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
              Shop by category
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#647067] sm:text-base">
              Browse a wide range of essentials for your home and everyday
              routine.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#166534] transition hover:gap-3 hover:text-[#B7791F]"
          >
            View all products
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group overflow-hidden rounded-2xl border border-[#E8DFC9] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#166534]/30 hover:shadow-xl"
            >
              <div className="relative aspect-[1.15/1] overflow-hidden bg-[#F5EBD7]">
                <img
                  src={getCategoryImage(category)}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  onError={(event) => {
                    event.currentTarget.src =
                      "https://placehold.co/500x400?text=DayBasket";
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                <span className="absolute bottom-3 left-3 right-3 text-sm font-bold text-white drop-shadow sm:text-base">
                  {category.name}
                </span>
              </div>

              <div className="flex min-h-[76px] items-center justify-between gap-2 p-3 sm:p-4">
                <p className="text-xs leading-5 text-[#647067] sm:text-sm">
                  {category.description || "Explore everyday essentials"}
                </p>
                <ChevronRight
                  size={17}
                  className="shrink-0 text-[#166534] transition group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SUBSCRIPTION PROMOTION */}
      <section className="relative overflow-hidden bg-[#174C32]">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#F9C66B]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FDE7B0] sm:text-sm">
              <CalendarDays size={17} />
              Make everyday shopping easier
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Your daily essentials,
              <span className="block text-[#F9C66B]">
                on your schedule.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-[#E2EBDD] sm:text-base">
              Set up recurring deliveries for the things you use every day.
              Adjust quantities, pause or skip deliveries whenever your plans
              change.
            </p>

            <Link
              to="/subscriptions"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#F9C66B] px-7 py-4 text-sm font-extrabold text-[#243C2B] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F5B942]"
            >
              Explore Subscriptions
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-[#F9C66B] p-3 text-[#174C32]">
                <PackageCheck size={24} />
              </div>
              <div>
                <p className="font-bold text-white">
                  Your regular essentials
                </p>
                <p className="mt-1 text-xs text-[#D5E3D6]">
                  Set up a routine that works for you
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "Milk", detail: "Daily essentials" },
                { name: "Vegetables", detail: "Fresh produce" },
                { name: "Water cans", detail: "Regular delivery" },
                { name: "Newspaper", detail: "Every morning" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-white/50 bg-[#FFF9ED] p-4 text-[#1F2937] sm:p-5"
                >
                  <div className="mb-3 inline-flex rounded-xl bg-[#F9E7BE] p-3 text-[#8A5A12]">
                    <PackageCheck size={21} />
                  </div>
                  <h3 className="text-sm font-bold sm:text-base">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#647067]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B7791F]">
            Why DayBasket?
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
            A simpler way to shop
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#647067] sm:text-base">
            Spend less time managing everyday shopping and more time on what
            matters.
          </p>
        </div>

        <div className="mt-11 grid gap-5 md:grid-cols-3">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-[#E8DFC9] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#166534]/30 hover:shadow-xl sm:p-8"
            >
              <div className="inline-flex rounded-2xl bg-[#E8F2DF] p-4 text-[#166534] transition group-hover:bg-[#166534] group-hover:text-white">
                <item.icon size={27} />
              </div>
              <h3 className="mt-6 text-lg font-extrabold text-[#1F2937]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#647067]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#E8DCC4] bg-[#F5EBD7] px-6 py-12 text-center sm:px-12 md:py-16">
          <div className="absolute -left-16 -top-20 h-56 w-56 rounded-full bg-[#F9C66B]/25 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#8A5A12] sm:text-sm">
              <Leaf size={15} />
              Your everyday shopping starts here
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
              Ready to fill your basket?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#647067] sm:text-base">
              Explore groceries and household essentials, all in one place.
              Make everyday shopping a little easier with DayBasket.
            </p>
            <Link
              to="/products"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#166534] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#14532D]"
            >
              Start Shopping
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#173B2A] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="rounded-xl bg-[#F9C66B] p-2.5 text-[#173B2A]">
                <ShoppingBasket size={23} />
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                DayBasket
              </span>
            </Link>
            <p className="mt-3 text-sm text-[#C8D5C9]">
              Everyday essentials, simplified.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-[#E0E9E0]">
            <Link to="/" className="transition hover:text-[#F9C66B]">
              Home
            </Link>
            <Link to="/products" className="transition hover:text-[#F9C66B]">
              Shop
            </Link>
            <Link
              to="/subscriptions"
              className="transition hover:text-[#F9C66B]"
            >
              Subscriptions
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/15 pt-6 text-center text-xs text-[#A9BBAE]">
          © {new Date().getFullYear()} DayBasket. All rights reserved.
        </div>
      </footer>
    </main>
  );
};

export default Home;