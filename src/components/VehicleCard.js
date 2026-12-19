import Link from "next/link";

export default function VehicleCard({ vehicle }) {
  return (
    <article className="vehicle-card">
      <Link href={`/vehicles/${vehicle.id}`}>
        <div className="relative">
          <img
            src={vehicle.image}
            alt={`${vehicle.brand} ${vehicle.model}`}
            className="h-56 w-full object-cover"
          />
          <span className="absolute left-3 top-3 rounded bg-[#102b46] px-3 py-1 text-xs font-bold text-white">
            {vehicle.condition}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#b18431]">
          {vehicle.brand}
        </p>
        <Link href={`/vehicles/${vehicle.id}`}>
          <h3 className="mt-2 text-lg font-bold text-[#102b46] hover:text-[#174d78]">
            {vehicle.model}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-gray-500">
          {vehicle.year} · {vehicle.fuel} · {vehicle.transmission}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-gray-500">Reference price</p>
            <p className="text-xl font-extrabold text-[#102b46]">
              {vehicle.currency} {vehicle.price.toLocaleString("en-US")}
            </p>
          </div>
          <Link href={`/vehicles/${vehicle.id}`} className="btn-primary">
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
