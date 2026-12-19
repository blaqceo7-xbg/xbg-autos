import Link from "next/link";
import { popularBrands, otherBrands } from "@/data/vehicles";

export const metadata = {
  title: "Vehicle Brands | XBG Autos",
};

export default function BrandsPage() {
    const brandRoutes = {
      Toyota: "/toyota",
      "Mercedes-Benz": "/mercedes",
      Lexus: "/lexus",
      Jetour: "/jetour",
      Mitsubishi: "/vehicles",
      Suzuki: "/vehicles",
      Iveco: "/vehicles",
      Sinotruk: "/vehicles",
    };
  return (
    <div className="container section">
      <p className="eyebrow">Manufacturers</p>
      <h1 className="mt-2 text-4xl font-black text-[#102b46]">
        Explore vehicle brands
      </h1>
      <p className="mt-4 max-w-3xl leading-7 text-gray-600">
        Browse popular manufacturers and discover passenger cars, 4x4 vehicles,
        pickups, trucks and specialist equipment. Availability depends on
        confirmed supplier stock.
      </p>

      <h2 className="mt-12 text-2xl font-black text-[#102b46]">
        Popular export brands
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {popularBrands.map((brand) => (
          <Link
            key={brand.name}
            href={brandRoutes[brand.name] || "/vehicles"}
            className="rounded-xl border bg-white p-6 transition hover:border-[#174d78] hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#102b46]">{brand.name}</h3>
              <span className="text-2xl text-[#d6a64b]">→</span>
            </div>
            <p className="mt-3 text-sm text-gray-500">
              Explore {brand.name} vehicles
            </p>
          </Link>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-black text-[#102b46]">
        Other manufacturers
      </h2>

      <div className="mt-6 flex flex-wrap gap-3">
        {otherBrands.map((brand) => (
          <Link
            key={brand}
            href="/vehicles"
            className="rounded-full border px-5 py-3 text-sm font-semibold hover:border-[#174d78] hover:text-[#174d78]"
          >
            {brand}
          </Link>
        ))}
      </div>

      <p className="mt-5 text-xs text-gray-500">
        *Reference counts are from the linked public catalogue, not verified XBG
        Autos stock.
      </p>
    </div>
  );
}
