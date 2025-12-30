import { Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const footerLinks = {
  "Get to Know Us": [
    "Careers",
    "Blog",
    "About Marketplace",
    "Investor Relations",
    "Devices & Services",
  ],
  "Make Money with Us": [
    "Sell products on Marketplace",
    "Sell on Business",
    "Sell apps",
    "Become an Affiliate",
    "Advertise Your Products",
    "Publish with Us",
  ],
  "Payment Products": [
    "Business Card",
    "Shop with Points",
    "Reload Your Balance",
    "Currency Converter",
  ],
  "Let Us Help You": [
    "Your Account",
    "Your Orders",
    "Shipping Rates & Policies",
    "Returns & Replacements",
    "Manage Your Content",
    "Help",
  ],
};

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "ja", name: "日本語" },
];

const countries = [
  { code: "us", name: "United States" },
  { code: "uk", name: "United Kingdom" },
  { code: "ca", name: "Canada" },
  { code: "au", name: "Australia" },
  { code: "de", name: "Germany" },
];

export function Footer() {
  return (
    <footer className="bg-[#F5F5F3] border-t border-[#E5E5E5]">
      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-full py-4 bg-gray-100 hover:bg-gray-200 text-sm font-medium text-gray-700 transition-colors"
      >
        Back to top
      </button>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-display font-semibold text-[#1A1A1A] mb-4">
                {title}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-600 hover:text-teal-600 hover:underline transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#E5E5E5]" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-600 to-teal-700 flex items-center justify-center">
              <span className="text-white font-display font-bold text-lg">M</span>
            </div>
            <span className="font-display font-bold text-lg text-[#1A1A1A]">
              Marketplace
            </span>
          </div>

          {/* Localization Controls */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-300 bg-white hover:bg-gray-50"
                >
                  <Globe className="h-4 w-4 mr-2" />
                  English
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {languages.map((lang) => (
                  <DropdownMenuItem key={lang.code} className="cursor-pointer">
                    {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Country Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-300 bg-white hover:bg-gray-50"
                >
                  🇺🇸 United States
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {countries.map((country) => (
                  <DropdownMenuItem key={country.code} className="cursor-pointer">
                    {country.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Legal Links */}
        <div className="mt-8 pt-6 border-t border-[#E5E5E5]">
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-teal-600 hover:underline">
              Conditions of Use
            </a>
            <a href="#" className="hover:text-teal-600 hover:underline">
              Privacy Notice
            </a>
            <a href="#" className="hover:text-teal-600 hover:underline">
              Your Ads Privacy Choices
            </a>
            <a href="#" className="hover:text-teal-600 hover:underline">
              Cookie Settings
            </a>
          </div>
          <p className="text-center text-xs text-gray-400 mt-4">
            © {new Date().getFullYear()} Marketplace Learning Platform. Built for educational purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
