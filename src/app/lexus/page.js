import BrandInventory from "@/components/BrandInventory";
import { brandCatalogues } from "@/data/brandCatalogues";

export const metadata = {
  title: "Lexus Luxury Vehicles | XBG Autos",
  description: "Explore Lexus LX 600, LX 700 and GX 460 reference listings.",
};

export default function LexusPage() {
  return <BrandInventory brand={brandCatalogues.lexus} />;
}
