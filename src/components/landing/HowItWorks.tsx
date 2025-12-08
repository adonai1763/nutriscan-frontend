import { Scan, Search, Sparkles, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Scan,
    title: "Scan the Barcode",
    description: "Open the app and point your camera at any food product's barcode.",
  },
  {
    number: "02",
    icon: Search,
    title: "Get Instant Info",
    description: "View complete nutritional breakdown, ingredients, and health score.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Discover Alternatives",
    description: "Get personalized recommendations for healthier options.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32 gradient-hero relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Three Simple Steps to Better Eating
          </h2>
          <p className="text-muted-foreground text-lg">
            Understanding your food has never been easier. Start making informed choices today.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/50 to-transparent" />
              )}

              <div className="relative bg-card rounded-2xl p-8 border border-border/50 shadow-soft hover:shadow-card transition-all duration-300 animate-slide-up" style={{ animationDelay: `${index * 0.15}s` }}>
                {/* Step number */}
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                  <span className="text-primary-foreground font-bold">{step.number}</span>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="/signup"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
          >
            Start scanning for free
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
