import Link from "next/link";
import { vehicles, popularBrands } from "@/data/vehicles";
import VehicleCard from "@/components/VehicleCard";

const categories = [
  {
    title: "4x4 & SUVs",
    description: "Explore utility vehicles for work and travel.",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b",
  },
  {
    title: "Passenger cars",
    description: "Browse executive, family and everyday vehicles.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
  },
  {
    title: "Pickups",
    description: "Discover versatile vehicles for demanding tasks.",
    image: "https://images.unsplash.com/photo-1551830820-330a71b99659",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative bg-[#102b46] text-white">
        <div className="container grid min-h-[540px] items-center gap-10 py-16 md:grid-cols-2">
          <div className="max-w-xl">
            <p className="eyebrow">Vehicle sourcing & export</p>
            <h1 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
              Find the right vehicle for your next journey.
            </h1>
            <p className="mt-6 max-w-lg leading-8 text-slate-300">
              Explore passenger cars, 4x4 vehicles, pickups and commercial
              vehicle listings. Contact our team to confirm availability,
              specifications and export arrangements.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/vehicles"
                className="btn-primary bg-[#d6a64b] text-[#102b46] hover:bg-[#e6bd72]"
              >
                Explore vehicles
              </Link>
              <Link
                href="/brands"
                className="btn-outline border-white/40 text-white"
              >
                Browse brands
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
              alt="Luxury vehicle"
              className="h-[330px] w-full object-cover md:h-[420px]"
            />
          </div>
        </div>
      </section>

      <section className="border-b bg-white">
        <div className="container grid gap-6 py-7 text-center sm:grid-cols-3">
          <div>
            <p className="text-2xl font-black text-[#102b46]">Cars</p>
            <p className="mt-1 text-sm text-gray-500">Passenger vehicles</p>
          </div>
          <div>
            <p className="text-2xl font-black text-[#102b46]">4x4</p>
            <p className="mt-1 text-sm text-gray-500">SUVs and pickups</p>
          </div>
          <div>
            <p className="text-2xl font-black text-[#102b46]">Export</p>
            <p className="mt-1 text-sm text-gray-500">
              International enquiries
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Browse by category</p>
              <h2 className="mt-2 text-3xl font-black text-[#102b46]">
                Find your vehicle
              </h2>
            </div>
            <Link
              href="/vehicles"
              className="hidden text-sm font-bold text-[#174d78] sm:block"
            >
              View vehicles →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {categories.map((item) => (
              <Link
                href="/vehicles"
                key={item.title}
                className="group relative overflow-hidden rounded-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 p-6 text-white">
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/80">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-[#f5f7fa]">
        <div className="container">
          <p className="eyebrow">Popular manufacturers</p>
          <h2 className="mt-2 text-3xl font-black text-[#102b46]">
            Browse vehicle brands
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {popularBrands.map((brand) => (
              <Link
                key={brand.name}
                href={brand.name === "Mercedes-Benz" ? "/mercedes" : "/brands"}
                className="rounded-lg border bg-white p-5 text-center hover:border-[#174d78]"
              >
                <p className="font-bold text-[#102b46]">{brand.name}</p>
                <p className="mt-2 text-xs text-gray-500">
                  {brand.count} reference listings*
                </p>
              </Link>
            ))}
          </div>
          <p className="mt-3 text-xs text-gray-500">
            *Counts are copied from the reference catalogue and are not verified
            XBG Autos inventory.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="eyebrow">Featured listing</p>
              <h2 className="mt-2 text-3xl font-black text-[#102b46]">
                Featured vehicle
              </h2>
            </div>
            <Link href="/vehicles" className="text-sm font-bold text-[#174d78]">
              View catalogue →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#102b46] py-16 text-white">
        <div className="container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">Need assistance?</p>
            <h2 className="mt-2 text-3xl font-black">
              Talk to our vehicle team.
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              Ask about vehicle specifications, availability and delivery
              options.
            </p>
          </div>
          <a
            href="https://wa.me/4447473293176"
            target="_blank"
            className="btn-primary bg-[#d6a64b] text-[#102b46]"
          >
            Contact on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
