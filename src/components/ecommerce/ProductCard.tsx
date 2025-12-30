import { useState } from "react";
import { Star, ShoppingCart, Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  isPrime?: boolean;
  badge?: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  index?: number;
}

export function ProductCard({ product, onAddToCart, index = 0 }: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    setIsAdded(true);
    onAddToCart(product);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={cn(
          "h-3.5 w-3.5",
          i < Math.floor(rating)
            ? "fill-amber-400 text-amber-400"
            : i < rating
            ? "fill-amber-400/50 text-amber-400"
            : "fill-gray-200 text-gray-200"
        )}
      />
    ));
  };

  return (
    <div
      className={cn(
        "group relative bg-white rounded-xl border border-[#E5E5E5] overflow-hidden transition-all duration-200",
        "hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:-translate-y-1",
        isHovered && "scale-[1.02]"
      )}
      style={{
        animationDelay: `${index * 50}ms`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-3 left-3 z-10">
          <span
            className={cn(
              "px-2.5 py-1 text-xs font-semibold rounded-full",
              product.badge === "Best Seller"
                ? "bg-amber-100 text-amber-700"
                : product.badge === "Deal"
                ? "bg-orange-500 text-white"
                : "bg-teal-100 text-teal-700"
            )}
          >
            {product.badge}
          </span>
        </div>
      )}

      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-3 right-3 z-10">
          <span className="px-2.5 py-1 text-xs font-bold bg-red-500 text-white rounded-full">
            -{discount}%
          </span>
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Quick View Overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 transition-opacity duration-200",
            isHovered && "opacity-100"
          )}
        >
          <Button
            variant="secondary"
            className="bg-white hover:bg-gray-100 text-gray-900 font-medium"
          >
            Quick View
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-medium text-sm text-gray-900 line-clamp-2 mb-2 min-h-[40px] group-hover:text-teal-700 transition-colors">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center">{renderStars(product.rating)}</div>
          <span className="text-xs text-gray-500">
            ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="font-mono-price font-semibold text-lg text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="font-mono-price text-sm text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Prime Badge */}
        {product.isPrime && (
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 rounded text-blue-700">
              <Zap className="h-3 w-3 fill-blue-500" />
              <span className="text-xs font-semibold">Prime</span>
            </div>
            <span className="text-xs text-gray-500">FREE Delivery</span>
          </div>
        )}

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          disabled={isAdded}
          className={cn(
            "w-full h-10 rounded-lg font-medium transition-all",
            isAdded
              ? "bg-green-500 hover:bg-green-500"
              : "bg-teal-600 hover:bg-teal-700"
          )}
        >
          {isAdded ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              Added!
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
