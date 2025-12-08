import { Scan, Brain, TrendingUp, Heart, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: Scan,
    title: "Instant Barcode Scanning",
    description: "Point your camera at any food barcode and get instant nutritional information in seconds.",
    color: "primary",
  },
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description: "Our smart algorithms analyze ingredients and provide personalized health insights.",
    color: "accent",
  },
  {
    icon: TrendingUp,
    title: "Health Score Rating",
    description: "Get a clear A-F grade for every product based on nutritional value and ingredients.",
    color: "primary",
  },
  {
    icon: Heart,
    title: "Healthier Alternatives",
    description: "Discover better alternatives to your favorite foods with similar taste profiles.",
    color: "accent",
  },
  {
    icon: Zap,
    title: "Track Your Progress",
    description: "Monitor your eating habits over time and see how your choices improve.",
    color: "primary",
  },
  {
    icon: Shield,
    title: "Allergen Alerts",
    description: "Set up personalized alerts for allergens and ingredients you want to avoid.",
    color: "accent",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Features</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Everything You Need to Eat Smarter
          </h2>
          <p className="text-muted-foreground text-lg">
            Powerful tools to help you understand what you eat and make better choices for your health.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-card animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 ${
                  feature.color === "primary" ? "bg-primary/10" : "bg-accent/10"
                }`}
              >
                <feature.icon
                  className={`w-7 h-7 ${feature.color === "primary" ? "text-primary" : "text-accent"}`}
                />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
