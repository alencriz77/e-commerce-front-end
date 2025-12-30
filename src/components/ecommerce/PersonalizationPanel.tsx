import { Eye, Cpu, Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function PersonalizationPanel() {
  const steps = [
    {
      icon: <Eye className="h-5 w-5" />,
      title: "User Behavior",
      description: "Viewed items, searches, cart history",
      color: "bg-blue-500",
    },
    {
      icon: <Cpu className="h-5 w-5" />,
      title: "Algorithm",
      description: "ML-powered analysis & matching",
      color: "bg-purple-500",
    },
    {
      icon: <Sparkles className="h-5 w-5" />,
      title: "Recommendations",
      description: "Personalized product suggestions",
      color: "bg-teal-500",
    },
  ];

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 md:p-10">
          {/* Frosted Glass Effect Background */}
          <div className="absolute inset-0 backdrop-blur-md bg-white/5" />
          
          {/* Teal Border Glow */}
          <div className="absolute inset-0 rounded-2xl ring-1 ring-teal-500/30" />
          
          {/* Radial Gradient Decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-sm font-medium mb-4">
                <Sparkles className="h-4 w-4" />
                Educational Insight
              </span>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-3">
                How Personalization Works
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto">
                Discover how e-commerce platforms use your browsing patterns to create
                a personalized shopping experience just for you.
              </p>
            </div>

            {/* Flow Diagram */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                  {/* Step Card */}
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 w-[220px] hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
                      {/* Icon */}
                      <div
                        className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4",
                          step.color
                        )}
                      >
                        {step.icon}
                      </div>

                      {/* Content */}
                      <h3 className="font-display font-semibold text-lg text-white mb-1">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-400">{step.description}</p>

                      {/* Step Number */}
                      <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">
                          {index + 1}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:flex items-center justify-center w-16">
                      <div className="relative">
                        <div className="w-12 h-0.5 bg-gradient-to-r from-white/20 to-white/40" />
                        <ArrowRight className="absolute -right-3 -top-2 h-4 w-4 text-white/40" />
                      </div>
                    </div>
                  )}

                  {/* Mobile Arrow */}
                  {index < steps.length - 1 && (
                    <div className="flex md:hidden items-center justify-center h-8 my-2">
                      <div className="w-0.5 h-full bg-gradient-to-b from-white/20 to-white/40" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom Note */}
            <div className="mt-10 text-center">
              <p className="text-sm text-gray-500">
                This is a simplified visualization. Real recommendation systems use
                sophisticated ML models including collaborative filtering, content-based
                filtering, and deep learning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
