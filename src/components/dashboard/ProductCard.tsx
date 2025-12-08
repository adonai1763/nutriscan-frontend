import { Heart, ChevronRight, AlertTriangle, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NutrientInfo {
  name: string;
  value: string;
  unit: string;
  percentage?: number;
}

interface ProductData {
  name: string;
  brand: string;
  image: string;
  score: string;
  scoreColor: string;
  calories: number;
  nutrients: NutrientInfo[];
  warnings: string[];
  positives: string[];
}

interface ProductCardProps {
  product: ProductData;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="bg-card rounded-2xl border border-border/50 shadow-soft overflow-hidden animate-scale-in">
      {/* Header */}
      <div className="p-6 border-b border-border/50">
        <div className="flex items-start gap-4">
          {/* Product image */}
          <div className="w-24 h-24 rounded-xl bg-secondary flex items-center justify-center overflow-hidden flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop";
              }}
            />
          </div>

          {/* Product info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-foreground truncate">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.brand}</p>
              </div>
              <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                <Heart className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Score badge */}
            <div className="flex items-center gap-3 mt-3">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${product.scoreColor}`}
              >
                {product.score}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Health Score</p>
                <p className="text-xs text-muted-foreground">{product.calories} kcal per serving</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nutrients */}
      <div className="p-6 border-b border-border/50">
        <h4 className="font-semibold text-foreground mb-4">Nutritional Information</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {product.nutrients.map((nutrient) => (
            <div key={nutrient.name} className="text-center p-3 rounded-xl bg-secondary/50">
              <p className="text-2xl font-bold text-foreground">
                {nutrient.value}
                <span className="text-sm font-normal text-muted-foreground">{nutrient.unit}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">{nutrient.name}</p>
              {nutrient.percentage && (
                <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(nutrient.percentage, 100)}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Warnings & Positives */}
      <div className="p-6 grid md:grid-cols-2 gap-4">
        {product.warnings.length > 0 && (
          <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <h4 className="font-semibold text-destructive">Watch Out</h4>
            </div>
            <ul className="space-y-2">
              {product.warnings.map((warning, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                  {warning}
                </li>
              ))}
            </ul>
          </div>
        )}

        {product.positives.length > 0 && (
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <Leaf className="w-5 h-5 text-primary" />
              <h4 className="font-semibold text-primary">Good Points</h4>
            </div>
            <ul className="space-y-2">
              {product.positives.map((positive, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  {positive}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Action */}
      <div className="px-6 pb-6">
        <Button variant="glass" className="w-full justify-between" size="lg">
          View Healthier Alternatives
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};
