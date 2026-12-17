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
      className="group overflow-hidden rounded-2xl border border-[#E8DFC9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#166534]/30 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-[#F5EBD7]">
        <img
          src={
            category.imageUrl ||
            "https://placehold.co/400x400?text=Category"
          }
          alt={category.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/400x400?text=Category";
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70" />

        <span className="absolute right-3 top-3 rounded-full bg-[#FFF9ED]/95 p-2 text-[#166534] opacity-0 shadow-sm transition group-hover:opacity-100">
          <ArrowUpRight size={17} />
        </span>
      </div>

      <div className="p-4 text-center">
        <h3 className="font-semibold text-[#1F2937] transition group-hover:text-[#166534]">
          {category.name}
        </h3>

        {category.description && (
          <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#647067]">
            {category.description}
          </p>
        )}
      </div>
    </Link>
  );
};

export default CategoryCard;