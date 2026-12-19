import BrandInventory from "@/components/BrandInventory";
import { brandCatalogues } from "@/data/brandCatalogues";

export const metadata = {
  title: "Toyota Vehicles | XBG Autos",
  description:
    "Explore Toyota Yaris, Corolla, Hilux, Hiace, RAV4 and Fortuner reference listings.",
};

export default function ToyotaPage() {
  return <BrandInventory brand={brandCatalogues.toyota} />;
}
