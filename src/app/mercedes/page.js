import VehicleCard from "@/components/VehicleCard";
import { vehicles } from "@/data/vehicles";

export const metadata = {
  title: "Mercedes-Benz Vehicles | XBG Autos",
};

export default function MercedesPage() {
  const mercedes = vehicles.filter(
    (vehicle) => vehicle.brand === "Mercedes-Benz",
  );

  return (
    <div className="container section">
      <p className="eyebrow">Vehicle manufacturer</p>
      <h1 className="mt-2 text-4xl font-black text-[#102b46]">
        Mercedes-Benz vehicles
      </h1>
      <p className="mt-4 max-w-3xl leading-7 text-gray-600">
        Explore Mercedes-Benz vehicle listings for export enquiries.
        Specifications, vehicle condition, price and availability must be
        confirmed with the seller before purchase.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <span className="rounded-full bg-[#f1f4f7] px-4 py-2 text-sm">
          Passenger cars
        </span>
        <span className="rounded-full bg-[#f1f4f7] px-4 py-2 text-sm">
          Sedans
        </span>
        <span className="rounded-full bg-[#f1f4f7] px-4 py-2 text-sm">
          Automatic
        </span>
        <span className="rounded-full bg-[#f1f4f7] px-4 py-2 text-sm">
          Export enquiries
        </span>
      </div>

      <div className="mt-9">
        {mercedes.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {mercedes.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border p-10 text-center text-gray-500">
            All Mercedes-Benz listings are currently configured.
          </p>
        )}
      </div>
    </div>
  );
}
