import { Link } from "react-router-dom";
import type { Category } from "../types";
import { ArrowUpRight } from "lucide-react";

interface Props {
  category: Category;
}

const CategoryCard = ({ category }: Props) => {
  return (
    <Link
      to={`/products?category=${category.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8DFC9] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#166534]/30 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F5EBD7]">
        <img
          src={
            category.imageUrl ||
            "https://placehold.co/500x400?text=DayBasket"
          }
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          onError={(event) => {
            event.currentTarget.src =
              "https://placehold.co/500x400?text=Category";
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />

        <span className="absolute right-3 top-3 rounded-full bg-white/95 p-2.5 text-[#166534] shadow-sm transition duration-300 group-hover:rotate-45 group-hover:bg-[#166534] group-hover:text-white">
          <ArrowUpRight size={17} />
        </span>

        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-lg font-extrabold text-white drop-shadow sm:text-xl">
            {category.name}
          </p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-between gap-3 p-4">
        <p className="line-clamp-2 text-xs leading-5 text-[#647067] sm:text-sm">
          {category.description || "Explore everyday essentials"}
        </p>

        <span className="shrink-0 text-xs font-bold text-[#166534] transition group-hover:translate-x-1">
          Explore
        </span>
      </div>
    </Link>
  );
};

export default CategoryCard;