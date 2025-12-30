import { useRef, useState, useEffect } from "react";
import {
  Smartphone,
  Shirt,
  Home,
  BookOpen,
  Dumbbell,
  Gamepad2,
  Car,
  Utensils,
  Baby,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
}

const categories: Category[] = [
  {
    id: "electronics",
    name: "Electronics",
    icon: <Smartphone className="h-6 w-6" />,
    color: "bg-blue-50 text-blue-600 hover:bg-blue-100",
  },
  {
    id: "fashion",
    name: "Fashion",
    icon: <Shirt className="h-6 w-6" />,
    color: "bg-pink-50 text-pink-600 hover:bg-pink-100",
  },
  {
    id: "home",
    name: "Home & Garden",
    icon: <Home className="h-6 w-6" />,
    color: "bg-green-50 text-green-600 hover:bg-green-100",
  },
  {
    id: "books",
    name: "Books",
    icon: <BookOpen className="h-6 w-6" />,
    color: "bg-amber-50 text-amber-600 hover:bg-amber-100",
  },
  {
    id: "sports",
    name: "Sports",
    icon: <Dumbbell className="h-6 w-6" />,
    color: "bg-red-50 text-red-600 hover:bg-red-100",
  },
  {
    id: "gaming",
    name: "Gaming",
    icon: <Gamepad2 className="h-6 w-6" />,
    color: "bg-purple-50 text-purple-600 hover:bg-purple-100",
  },
  {
    id: "automotive",
    name: "Automotive",
    icon: <Car className="h-6 w-6" />,
    color: "bg-slate-50 text-slate-600 hover:bg-slate-100",
  },
  {
    id: "food",
    name: "Food & Grocery",
    icon: <Utensils className="h-6 w-6" />,
    color: "bg-orange-50 text-orange-600 hover:bg-orange-100",
  },
  {
    id: "baby",
    name: "Baby",
    icon: <Baby className="h-6 w-6" />,
    color: "bg-cyan-50 text-cyan-600 hover:bg-cyan-100",
  },
  {
    id: "beauty",
    name: "Beauty",
    icon: <Sparkles className="h-6 w-6" />,
    color: "bg-rose-50 text-rose-600 hover:bg-rose-100",
  },
];

interface CategoryRibbonProps {
  onCategorySelect?: (categoryId: string) => void;
  selectedCategory?: string;
}

export function CategoryRibbon({
  onCategorySelect,
  selectedCategory,
}: CategoryRibbonProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
    setTimeout(checkScroll, 300);
  };

  return (
    <section className="relative py-6 bg-[#FAFAF8]">
      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-4 relative">
        {/* Left Arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          </button>
        )}

        {/* Categories Container */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-2 py-2"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => onCategorySelect?.(category.id)}
              className={cn(
                "flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-200 min-w-[100px] shrink-0",
                category.color,
                selectedCategory === category.id && "ring-2 ring-teal-500 ring-offset-2",
                "hover:scale-105 hover:-translate-y-1"
              )}
              style={{
                scrollSnapAlign: "start",
                animationDelay: `${index * 50}ms`,
              }}
            >
              <div className="p-3 rounded-full bg-white/60 backdrop-blur-sm">
                {category.icon}
              </div>
              <span className="text-sm font-medium whitespace-nowrap">
                {category.name}
              </span>
            </button>
          ))}
        </div>

        {/* Right Arrow */}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5 text-gray-600" />
          </button>
        )}
      </div>

      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
