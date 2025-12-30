import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  cta: string;
  ctaSecondary?: string;
  image: string;
  gradient: string;
}

const slides: HeroSlide[] = [
  {
    id: 1,
    title: "Summer Sale",
    subtitle: "Up to 50% off on electronics, fashion & more",
    cta: "Shop Now",
    ctaSecondary: "View Deals",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
    gradient: "from-teal-900/90 via-teal-800/70 to-transparent",
  },
  {
    id: 2,
    title: "New Arrivals",
    subtitle: "Discover the latest trends in fashion",
    cta: "Explore Collection",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80",
    gradient: "from-purple-900/90 via-purple-800/70 to-transparent",
  },
  {
    id: 3,
    title: "Tech Week",
    subtitle: "Premium gadgets at unbeatable prices",
    cta: "Shop Tech",
    ctaSecondary: "Learn More",
    image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1600&q=80",
    gradient: "from-slate-900/90 via-slate-800/70 to-transparent",
  },
  {
    id: 4,
    title: "Home Essentials",
    subtitle: "Transform your space with our curated picks",
    cta: "Browse Home",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80",
    gradient: "from-amber-900/90 via-amber-800/70 to-transparent",
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section
      className="relative w-full h-[60vh] min-h-[400px] max-h-[600px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-600",
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          {/* Background Image with Parallax effect */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
            style={{
              backgroundImage: `url(${slide.image})`,
              transform: index === currentSlide ? "scale(1)" : "scale(1.05)",
            }}
          />

          {/* Gradient Overlay */}
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-r",
              slide.gradient
            )}
          />

          {/* Radial Teal Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(15,118,110,0.2)_0%,_transparent_50%)]" />

          {/* Content */}
          <div className="relative z-20 container mx-auto h-full flex items-center px-4">
            <div
              className={cn(
                "max-w-xl transition-all duration-700 delay-200",
                index === currentSlide
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              )}
            >
              <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 max-w-md">
                {slide.subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-6 text-base rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                >
                  {slide.cta}
                </Button>
                {slide.ctaSecondary && (
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/30 bg-white/10 text-white hover:bg-white/20 font-semibold px-8 py-6 text-base rounded-xl backdrop-blur-sm"
                  >
                    {slide.ctaSecondary}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dot Navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              index === currentSlide
                ? "w-8 bg-white"
                : "w-2 bg-white/50 hover:bg-white/70"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
