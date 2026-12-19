import BrandInventory from "@/components/BrandInventory";
import { brandCatalogues } from "@/data/brandCatalogues";

export const metadata = {
  title: "Jetour SUVs | XBG Autos",
  description: "Explore Jetour T2 Traveler, T2 and T2 PHEV reference listings.",
};

export default function JetourPage() {
  return <BrandInventory brand={brandCatalogues.jetour} />;
}
