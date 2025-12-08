import { useState } from "react";
import { Scan, Camera, Upload, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ScannerAreaProps {
  onScan: (barcode: string) => void;
}

export const ScannerArea = ({ onScan }: ScannerAreaProps) => {
  const [barcode, setBarcode] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const handleManualSearch = () => {
    if (barcode.trim()) {
      onScan(barcode.trim());
    }
  };

  const handleScanClick = () => {
    setIsScanning(true);
    // Simulate scan - in production, this would use camera API
    setTimeout(() => {
      setIsScanning(false);
      onScan("3017620422003"); // Example barcode (Nutella)
    }, 2000);
  };

  return (
    <div className="bg-card rounded-2xl border border-border/50 shadow-soft p-6 animate-fade-in">
      <h2 className="text-xl font-semibold text-foreground mb-6">Scan or Search</h2>

      {/* Scanner area */}
      <div className="relative mb-6">
        <div
          className={`aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-4 transition-all duration-300 ${
            isScanning
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50 hover:bg-secondary/30"
          }`}
        >
          {isScanning ? (
            <>
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl border-4 border-primary animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Scan className="w-12 h-12 text-primary animate-pulse" />
                </div>
              </div>
              <p className="text-primary font-medium">Scanning...</p>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Camera className="w-10 h-10 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-foreground font-medium mb-1">Point camera at barcode</p>
                <p className="text-sm text-muted-foreground">Or use the button below</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 mb-6">
        <Button
          variant="hero"
          className="flex-1"
          onClick={handleScanClick}
          disabled={isScanning}
        >
          <Scan className="w-5 h-5" />
          {isScanning ? "Scanning..." : "Start Scanning"}
        </Button>
        <Button variant="outline" className="flex-1">
          <Upload className="w-5 h-5" />
          Upload Image
        </Button>
      </div>

      {/* Manual search */}
      <div className="relative">
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
          <div className="flex-1 h-px bg-border" />
          <span>or enter barcode manually</span>
          <div className="flex-1 h-px bg-border" />
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Enter barcode number..."
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
              className="pl-10"
              onKeyDown={(e) => e.key === "Enter" && handleManualSearch()}
            />
          </div>
          <Button variant="default" onClick={handleManualSearch}>
            Search
          </Button>
        </div>
      </div>
    </div>
  );
};
