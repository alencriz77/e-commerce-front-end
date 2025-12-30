import { useState, useRef, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  User,
  ChevronDown,
  Package,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  isCartAnimating?: boolean;
}

const categories = [
  { name: "All Categories", subcategories: ["View All"] },
  {
    name: "Electronics",
    subcategories: ["Laptops", "Phones", "Tablets", "Accessories", "Audio"],
  },
  {
    name: "Fashion",
    subcategories: ["Men", "Women", "Kids", "Shoes", "Accessories"],
  },
  {
    name: "Home & Garden",
    subcategories: ["Furniture", "Decor", "Kitchen", "Garden", "Storage"],
  },
  {
    name: "Books",
    subcategories: ["Fiction", "Non-Fiction", "Academic", "Children", "Comics"],
  },
  {
    name: "Sports",
    subcategories: ["Fitness", "Outdoor", "Team Sports", "Cycling", "Swimming"],
  },
];

const searchSuggestions = [
  "wireless headphones",
  "laptop stand",
  "mechanical keyboard",
  "running shoes",
  "smart watch",
  "coffee maker",
];

export function Navbar({ cartCount, onCartClick, isCartAnimating }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const searchRef = useRef<HTMLDivElement>(null);

  const filteredSuggestions = searchSuggestions.filter((s) =>
    s.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full h-[72px] bg-white border-b border-[#E5E5E5] shadow-sm">
      <div className="container mx-auto h-full flex items-center gap-4 px-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-600 to-teal-700 flex items-center justify-center">
            <span className="text-white font-display font-bold text-xl">M</span>
          </div>
          <span className="font-display font-bold text-xl text-[#1A1A1A] hidden sm:block">
            Marketplace
          </span>
        </div>

        {/* Category Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="hidden md:flex items-center gap-2 border-[#E5E5E5] bg-white hover:bg-gray-50"
            >
              <Menu className="h-4 w-4" />
              <span className="max-w-[120px] truncate">{selectedCategory}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64" align="start">
            {categories.map((cat) => (
              <DropdownMenu key={cat.name}>
                <DropdownMenuTrigger asChild>
                  <DropdownMenuItem
                    className="flex justify-between cursor-pointer"
                    onClick={() => setSelectedCategory(cat.name)}
                  >
                    {cat.name}
                    {cat.subcategories.length > 1 && (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </DropdownMenuItem>
                </DropdownMenuTrigger>
              </DropdownMenu>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Search Bar */}
        <div ref={searchRef} className="flex-1 max-w-2xl relative">
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Search products, brands, and more..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              className="w-full h-11 pl-4 pr-12 rounded-xl border border-[#E5E5E5] bg-[#FAFAF8] focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm"
            />
            <Button
              size="icon"
              className="absolute right-1 h-9 w-9 bg-teal-600 hover:bg-teal-700 rounded-lg"
            >
              <Search className="h-4 w-4 text-white" />
            </Button>
          </div>

          {/* Autocomplete Suggestions */}
          {showSuggestions && searchQuery.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl border border-[#E5E5E5] shadow-lg overflow-hidden z-50">
              {filteredSuggestions.length > 0 ? (
                filteredSuggestions.map((suggestion, i) => (
                  <button
                    key={i}
                    className="w-full px-4 py-3 text-left text-sm hover:bg-[#FAFAF8] flex items-center gap-3 transition-colors"
                    onClick={() => {
                      setSearchQuery(suggestion);
                      setShowSuggestions(false);
                    }}
                  >
                    <Search className="h-4 w-4 text-gray-400" />
                    <span>{suggestion}</span>
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-gray-500">
                  No suggestions found
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Account */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="hidden sm:flex items-center gap-2 hover:bg-gray-100"
              >
                <User className="h-5 w-5" />
                <div className="hidden lg:flex flex-col items-start">
                  <span className="text-xs text-gray-500">Hello, Sign in</span>
                  <span className="text-sm font-medium">Account</span>
                </div>
                <ChevronDown className="h-4 w-4 hidden lg:block" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="p-3 border-b">
                <Button className="w-full bg-teal-600 hover:bg-teal-700">
                  Sign In
                </Button>
                <p className="text-xs text-center mt-2 text-gray-500">
                  New customer?{" "}
                  <a href="#" className="text-teal-600 hover:underline">
                    Start here
                  </a>
                </p>
              </div>
              <DropdownMenuItem className="cursor-pointer">
                Your Account
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                Your Lists
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                Your Recommendations
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Orders */}
          <Button
            variant="ghost"
            className="hidden md:flex items-center gap-2 hover:bg-gray-100"
          >
            <Package className="h-5 w-5" />
            <div className="hidden lg:flex flex-col items-start">
              <span className="text-xs text-gray-500">Returns</span>
              <span className="text-sm font-medium">& Orders</span>
            </div>
          </Button>

          {/* Cart */}
          <Button
            variant="ghost"
            className={cn(
              "relative flex items-center gap-1 hover:bg-gray-100",
              isCartAnimating && "animate-glow"
            )}
            onClick={onCartClick}
          >
            <div className="relative">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span
                  className={cn(
                    "absolute -top-2 -right-2 h-5 w-5 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center",
                    isCartAnimating && "animate-bounce-badge"
                  )}
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:block text-sm font-medium">Cart</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
