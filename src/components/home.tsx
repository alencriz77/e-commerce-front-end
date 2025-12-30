import { useState, useCallback } from "react";
import { Navbar } from "@/components/ecommerce/Navbar";
import { HeroCarousel } from "@/components/ecommerce/HeroCarousel";
import { CategoryRibbon } from "@/components/ecommerce/CategoryRibbon";
import { ProductSection } from "@/components/ecommerce/ProductSection";
import { PersonalizationPanel } from "@/components/ecommerce/PersonalizationPanel";
import { Footer } from "@/components/ecommerce/Footer";
import { Product } from "@/components/ecommerce/ProductCard";
import {
  recommendedProducts,
  bestSellers,
  dealsOfTheDay,
  trendingProducts,
} from "@/data/products";

function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [isCartAnimating, setIsCartAnimating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>();

  const handleAddToCart = useCallback((product: Product) => {
    setCartCount((prev) => prev + 1);
    setIsCartAnimating(true);
    setTimeout(() => setIsCartAnimating(false), 600);
  }, []);

  const handleCartClick = useCallback(() => {
    // Cart click handler - would navigate to cart page in real app
    console.log("Cart clicked - would open cart page");
  }, []);

  const handleCategorySelect = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
    // In a real app, this would filter products or navigate
    console.log("Category selected:", categoryId);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      {/* Persistent Navigation Bar */}
      <Navbar
        cartCount={cartCount}
        onCartClick={handleCartClick}
        isCartAnimating={isCartAnimating}
      />

      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Category Ribbon */}
      <CategoryRibbon
        onCategorySelect={handleCategorySelect}
        selectedCategory={selectedCategory}
      />

      {/* Product Sections */}
      <main className="pb-8">
        {/* Recommended for You */}
        <ProductSection
          title="Recommended for You"
          subtitle="Based on your browsing history"
          products={recommendedProducts}
          onAddToCart={handleAddToCart}
          variant="grid"
        />

        {/* Deals of the Day */}
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 py-8 my-4">
          <ProductSection
            title="⚡ Deals of the Day"
            subtitle="Limited time offers - up to 40% off"
            products={dealsOfTheDay}
            onAddToCart={handleAddToCart}
            variant="scroll"
          />
        </div>

        {/* Personalization Insight Panel */}
        <PersonalizationPanel />

        {/* Best Sellers */}
        <ProductSection
          title="Best Sellers"
          subtitle="Top rated products this month"
          products={bestSellers}
          onAddToCart={handleAddToCart}
          variant="grid"
        />

        {/* Trending Now */}
        <ProductSection
          title="Trending Now"
          subtitle="Popular products our customers love"
          products={trendingProducts}
          onAddToCart={handleAddToCart}
          variant="scroll"
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
