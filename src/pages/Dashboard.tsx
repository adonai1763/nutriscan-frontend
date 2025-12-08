import { useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { ScannerArea } from "@/components/dashboard/ScannerArea";
import { ProductCard } from "@/components/dashboard/ProductCard";
import { RecentScans } from "@/components/dashboard/RecentScans";
import { QuickStats } from "@/components/dashboard/QuickStats";
import { Bell, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock product data - in production, this would come from your backend
const mockProduct = {
  name: "Nutella Hazelnut Spread",
  brand: "Ferrero",
  image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=200&h=200&fit=crop",
  score: "D",
  scoreColor: "bg-destructive/80 text-destructive-foreground",
  calories: 200,
  nutrients: [
    { name: "Protein", value: "2", unit: "g", percentage: 4 },
    { name: "Carbs", value: "22", unit: "g", percentage: 30 },
    { name: "Fat", value: "11", unit: "g", percentage: 45 },
    { name: "Sugar", value: "21", unit: "g", percentage: 70 },
  ],
  warnings: [
    "High in sugar (21g per serving)",
    "Contains palm oil",
    "High calorie density",
  ],
  positives: [
    "Contains hazelnuts (13%)",
    "No artificial preservatives",
  ],
};

const Dashboard = () => {
  const [scannedProduct, setScannedProduct] = useState<typeof mockProduct | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleScan = (barcode: string) => {
    console.log("Scanned barcode:", barcode);
    // Simulate API call - in production, fetch from your backend
    setTimeout(() => {
      setScannedProduct(mockProduct);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar - hidden on mobile */}
      <div className={`hidden lg:block`}>
        <DashboardSidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
          <DashboardSidebar />
        </div>
      )}

      {/* Main content */}
      <div className="lg:ml-64 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border/50">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsSidebarOpen(true)}>
                <Menu className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
                <p className="text-sm text-muted-foreground hidden sm:block">Welcome back, John!</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full" />
            </Button>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-8">
          {/* Quick stats */}
          <QuickStats />

          {/* Main grid */}
          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            {/* Scanner and product info */}
            <div className="lg:col-span-2 space-y-6">
              <ScannerArea onScan={handleScan} />
              {scannedProduct && <ProductCard product={scannedProduct} />}
            </div>

            {/* Sidebar content */}
            <div className="space-y-6">
              <RecentScans />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
