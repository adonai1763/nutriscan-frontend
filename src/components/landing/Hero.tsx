import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Scan, Shield, Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen gradient-hero flex items-center pt-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="max-w-xl animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Smart Food Analysis</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Scan & Understand Your{" "}
              <span className="text-gradient">Food</span> in Seconds
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Know exactly what you're eating. Get instant nutritional insights, health scores, 
              and personalized recommendations for healthier alternatives.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/signup" className="gap-2">
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="glass" size="xl" asChild>
                <a href="#how-it-works">See How It Works</a>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-border/50">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Scan className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">100K+</div>
                  <div className="text-xs text-muted-foreground">Products Scanned</div>
                </div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Privacy First</div>
                  <div className="text-xs text-muted-foreground">Your data is safe</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right content - Phone mockup */}
          <div className="relative animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative mx-auto w-72 md:w-80">
              {/* Phone frame */}
              <div className="relative rounded-[3rem] border-8 border-foreground/10 bg-card shadow-card overflow-hidden">
                {/* Phone screen */}
                <div className="aspect-[9/19] bg-gradient-to-b from-secondary to-card p-4">
                  {/* Mock UI */}
                  <div className="h-full flex flex-col">
                    {/* Status bar */}
                    <div className="flex justify-between text-xs text-muted-foreground mb-4">
                      <span>9:41</span>
                      <div className="flex gap-1">
                        <div className="w-4 h-2 rounded-sm bg-foreground/30" />
                        <div className="w-4 h-2 rounded-sm bg-foreground/30" />
                        <div className="w-6 h-2 rounded-sm bg-primary" />
                      </div>
                    </div>

                    {/* Scan area */}
                    <div className="flex-1 flex flex-col items-center justify-center gap-4">
                      <div className="w-48 h-48 rounded-2xl border-4 border-dashed border-primary/50 flex items-center justify-center animate-pulse-soft">
                        <Scan className="w-16 h-16 text-primary/50" />
                      </div>
                      <p className="text-sm text-muted-foreground text-center">
                        Point camera at barcode
                      </p>
                    </div>

                    {/* Bottom card preview */}
                    <div className="bg-card rounded-2xl p-4 shadow-soft border border-border/50">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                          <span className="text-2xl">🥗</span>
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-sm">Organic Salad Mix</div>
                          <div className="text-xs text-muted-foreground">Score: 92/100</div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                          <span className="text-primary-foreground text-xs font-bold">A</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -left-8 top-1/4 animate-float">
                <div className="bg-card rounded-xl p-3 shadow-card border border-border/50">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                      <span className="text-lg">🔥</span>
                    </div>
                    <div>
                      <div className="text-xs font-semibold">Calories</div>
                      <div className="text-lg font-bold text-accent">245</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-8 top-1/2 animate-float" style={{ animationDelay: "1s" }}>
                <div className="bg-card rounded-xl p-3 shadow-card border border-border/50">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                      <span className="text-lg">💪</span>
                    </div>
                    <div>
                      <div className="text-xs font-semibold">Protein</div>
                      <div className="text-lg font-bold text-primary">18g</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
