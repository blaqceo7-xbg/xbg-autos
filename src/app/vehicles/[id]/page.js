import Link from "next/link";
import { notFound } from "next/navigation";
import { vehicles } from "@/data/vehicles";
import VehicleGallery from "@/components/VehicleGallery";

export function generateStaticParams() {
  return vehicles.map((vehicle) => ({ id: vehicle.id }));
}

export default async function VehicleDetailsPage({ params }) {
  const { id } = await params;
  const vehicle = vehicles.find((item) => item.id === id);

  if (!vehicle) notFound();

  const specifications = [
    ["Reference", vehicle.ref],
    ["Condition", vehicle.condition],
    ["Brand", vehicle.brand],
    ["Model", vehicle.model],
    ["Category", vehicle.category],
    ["Production year", vehicle.year],
    ["Seats", vehicle.seats],
    ["Doors", vehicle.doors],
    ["Engine", vehicle.engine],
    ["Power", vehicle.power],
    ["Fuel", vehicle.fuel],
    ["Emission standard", vehicle.euro],
    ["Transmission", vehicle.transmission],
  ];

  return (
    <div className="container section">
      <div className="mb-7 text-sm text-gray-500">
        <Link href="/" className="hover:text-[#174d78]">
          Home
        </Link>
        {" / "}
        <Link href="/vehicles" className="hover:text-[#174d78]">
          Vehicles
        </Link>
        {" / "}
        {vehicle.brand}
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.9fr]">
        <VehicleGallery images={vehicle.gallery} />

        <div>
          <p className="eyebrow">{vehicle.brand}</p>
          <h1 className="mt-2 text-3xl font-black leading-tight text-[#102b46]">
            {vehicle.model}
          </h1>
          <p className="mt-3 text-sm text-gray-500">Reference: {vehicle.ref}</p>

          <div className="mt-7 rounded-xl bg-[#f5f7fa] p-6">
            <p className="text-sm text-gray-500">Reference export price</p>
            <p className="mt-1 text-3xl font-black text-[#102b46]">
              {vehicle.currency} {vehicle.price.toLocaleString("en-US")}
            </p>
            <p className="mt-2 text-xs leading-5 text-gray-500">
              Excluding VAT. This is XBG Autos offer. Obtain a written quotation before payment.
            </p>
            <Link href="/checkout" className="btn-primary mt-6 w-full">
              Continue to purchase enquiry
            </Link>
            <a
              href={`https://wa.me/4447473293176?text=${encodeURIComponent(
                `Hello, I would like information about ${vehicle.brand} ${vehicle.model}, reference ${vehicle.ref}.`,
              )}`}
              target="_blank"
              className="btn-outline mt-3 w-full"
            >
              Ask about this vehicle
            </a>
          </div>

          <p className="mt-6 text-sm leading-7 text-gray-600">
            {vehicle.description}
          </p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-black text-[#102b46]">
          Vehicle specifications
        </h2>
        <div className="mt-5 grid gap-px overflow-hidden rounded-xl border bg-gray-200 sm:grid-cols-2">
          {specifications.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-5 bg-white p-4"
            >
              <span className="text-sm text-gray-500">{label}</span>
              <span className="text-right text-sm font-bold">{value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-black text-[#102b46]">
          Equipment and options
        </h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {vehicle.features.map((feature) => (
            <div key={feature} className="rounded-lg border p-4 text-sm">
              <span className="mr-2 text-[#b18431]">✓</span>
              {feature}
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
        Vehicle listings, equipment, photographs, specifications and prices must
        be checked against the actual vehicle and a current written quotation.
        Stock is subject to prior sale.
      </div>
    </div>
  );
}
