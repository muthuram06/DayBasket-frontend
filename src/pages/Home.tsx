import { Link } from "react-router-dom";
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
} from "lucide-react";

const categories = [
  {
    name: "Fruits",
    description: "Fresh seasonal fruits",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700&auto=format&fit=crop&q=85",
  },
  {
    name: "Vegetables",
    description: "Everyday fresh vegetables",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&auto=format&fit=crop&q=85",
  },
  {
    name: "Dairy & Eggs",
    description: "Milk, butter, eggs and more",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=700&auto=format&fit=crop&q=85",
  },
  {
    name: "Rice & Grains",
    description: "Rice, pulses and pantry staples",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=700&auto=format&fit=crop&q=85",
  },
  {
    name: "Personal Care",
    description: "Shampoo, soap, skincare and more",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&auto=format&fit=crop&q=85",
  },
  {
    name: "Bath & Body",
    description: "Body wash, lotions and bath essentials",
    image:
      "https://www.kimirica.shop/cdn/shop/files/Hotel-Collection-Page-Collection-Images-07.jpg?v=1729764901&width=800",
  },
  {
    name: "Home Cleaning",
    description: "Floor cleaners, detergents and cleaners",
    image:
      "https://www.monroviacleaning.com/assets/hero-cleaning-j_JwLcMT.webp",
  },
  {
    name: "Oral Care",
    description: "Toothpaste, toothbrushes and mouthwash",
    image:
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=700&auto=format&fit=crop&q=85",
  },
  {
    name: "Snacks & Beverages",
    description: "Biscuits, juices and quick snacks",
    image:
      "https://www.fnp.com/images/pr/x/v20221010171823/happiness-loaded-munchies-gift-tray_1.jpg",
  },
  {
    name: "Kitchen Essentials",
    description: "Cooking oil, spices and daily needs",
    image:
      "https://auraamart.in/images/hero/grocery.jpeg",
  },
];

const benefits = [
  {
    icon: Truck,
    title: "Convenient Delivery",
    description:
      "Get your everyday essentials delivered right to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Quality You Can Trust",
    description:
      "Shop confidently with carefully selected everyday products.",
  },
  {
    icon: Clock,
    title: "Save Your Time",
    description:
      "Spend less time shopping and more time doing what matters.",
  },
];

const Home = () => {
  return (
    <div className="overflow-hidden bg-[#FFF9ED] text-[#1F2937]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#FFF9ED]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24">

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8DCC4] bg-white px-4 py-2 text-sm font-semibold text-[#166534] shadow-sm">
              <Leaf size={16} />
              Freshness delivered to your doorstep
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#1F2937] sm:text-5xl lg:text-6xl">
              Everyday Essentials,
              <span className="block text-[#166534]">
                Simplified.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#647067] md:text-lg">
              Your everyday groceries, household essentials and
              daily needs — all in one convenient basket.
              Shop smarter with DayBasket.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-3 rounded-xl bg-[#166534] px-7 py-4 font-semibold text-white shadow-lg shadow-green-900/15 transition hover:-translate-y-1 hover:bg-[#14532D]"
              >
                Explore Products
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/subscriptions"
                className="inline-flex items-center gap-3 rounded-xl border border-[#166534] bg-white px-7 py-4 font-semibold text-[#166534] transition hover:bg-[#F0F5E9]"
              >
                <CalendarDays size={19} />
                Explore Subscriptions
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#647067]">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#166534]" />
                Easy ordering
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#166534]" />
                Daily essentials
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#F59E0B]/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-[#E8DCC4] shadow-2xl shadow-[#765C35]/15">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&auto=format&fit=crop&q=90"
                alt="Fresh vegetables and groceries"
                className="h-[340px] w-full object-cover sm:h-[430px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/40 bg-[#FFFDF7]/95 p-5 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-[#E8F2DF] p-3 text-[#166534]">
                    <ShoppingBasket size={27} />
                  </div>
                  <div>
                    <p className="font-bold text-[#1F2937]">
                      Your daily basket, sorted.
                    </p>
                    <p className="mt-1 text-sm text-[#647067]">
                      Everything you need in one place.
                    </p>
                  </div>
                  <div className="ml-auto hidden h-3 w-3 rounded-full bg-[#F59E0B] sm:block" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">

        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-[#B7791F]">
              Explore DayBasket
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1F2937] sm:text-4xl">
              Shop by Category
            </h2>
            <p className="mt-3 text-[#647067]">
              Find the essentials you need for every day.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 font-semibold text-[#166534] transition hover:text-[#B7791F]"
          >
            View all products
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to="/products"
              className="group overflow-hidden rounded-2xl border border-[#EAE2D3] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#D6B879] hover:shadow-xl"
            >
              <div className="h-52 overflow-hidden bg-[#F5F0E5]">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-[#1F2937]">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm text-[#647067]">
                  {category.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#166534] transition group-hover:text-[#B7791F]">
                  Explore
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SUBSCRIPTION PROMOTION */}
      <section className="bg-[#174C32]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 text-white sm:px-8 md:grid-cols-2 md:py-20">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-[#FDE7B0]">
              <CalendarDays size={17} />
              Make everyday shopping easier
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl">
              Your daily essentials,
              <span className="block text-[#F9C66B]">
                on your schedule.
              </span>
            </h2>

            <p className="mt-5 max-w-lg leading-8 text-[#E2EBDD]">
              Set up recurring deliveries for your everyday needs.
              Manage quantities, pause or skip deliveries whenever
              your plans change.
            </p>

            <Link
              to="/subscriptions"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#F9C66B] px-7 py-4 font-bold text-[#243C2B] transition hover:bg-[#F5B942]"
            >
              Manage Subscriptions
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur-sm">
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: "Milk", detail: "Daily essentials" },
                { name: "Vegetables", detail: "Fresh produce" },
                { name: "Water cans", detail: "Regular delivery" },
                { name: "Newspaper", detail: "Every morning" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-[#EAE2D3] bg-[#FFF9ED] p-5 text-[#1F2937]"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-[#F9E7BE] p-3 text-[#8A5A12]">
                    <PackageCheck size={23} />
                  </div>
                  <h3 className="font-bold">{item.name}</h3>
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

        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#B7791F]">
            Why DayBasket?
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#1F2937] sm:text-4xl">
            Shopping made simpler
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#647067]">
            A convenient way to take care of your everyday shopping.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#EAE2D3] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-[#D6B879] hover:shadow-lg"
            >
              <div className="inline-flex rounded-2xl bg-[#E8F2DF] p-4 text-[#166534]">
                <item.icon size={29} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#1F2937]">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-[#647067]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#E8DCC4] bg-[#F5EBD7] px-6 py-12 text-center sm:px-12 md:py-16">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#8A5A12]">
            Your everyday shopping starts here
          </span>
          <h2 className="mt-5 text-3xl font-extrabold text-[#1F2937] sm:text-4xl">
            Ready to fill your basket?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#647067]">
            Explore everyday groceries and make shopping a little easier
            with DayBasket.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#166534] px-8 py-4 font-bold text-white transition hover:bg-[#14532D]"
          >
            Start Shopping
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#173B2A] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#F9C66B] p-2 text-[#173B2A]">
                <ShoppingBasket size={23} />
              </div>
              <span className="text-xl font-extrabold">DayBasket</span>
            </div>
            <p className="mt-3 text-sm text-[#C8D5C9]">
              Everyday essentials, simplified.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-[#E0E9E0]">
            <Link to="/" className="transition hover:text-[#F9C66B]">Home</Link>
            <Link to="/products" className="transition hover:text-[#F9C66B]">Products</Link>
            <Link to="/subscriptions" className="transition hover:text-[#F9C66B]">Subscriptions</Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/15 pt-6 text-center text-xs text-[#A9BBAE]">
          © {new Date().getFullYear()} DayBasket. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default Home;