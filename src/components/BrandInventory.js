"use client";

import { useMemo, useState } from "react";

export default function BrandInventory({ brand }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [fuel, setFuel] = useState("All");

  const categories = [
    "All",
    ...new Set(brand.vehicles.map((vehicle) => vehicle.category)),
  ];

  const fuels = [
    "All",
    ...new Set(brand.vehicles.map((vehicle) => vehicle.fuel)),
  ];

  const results = useMemo(() => {
    return brand.vehicles.filter((vehicle) => {
      const matchesSearch = vehicle.model
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || vehicle.category === category;

      const matchesFuel = fuel === "All" || vehicle.fuel === fuel;

      return matchesSearch && matchesCategory && matchesFuel;
    });
  }, [brand, search, category, fuel]);

  function enquiryLink(vehicle) {
    const message = `Hello, I would like to enquire about the ${brand.name} ${vehicle.model}, reference ${vehicle.ref}. Please confirm current availability, final price and export details.`;

    return `https://wa.me/4447473293176?text=${encodeURIComponent(message)}`;
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#102b46] text-white">
        <img
          src={brand.image}
          alt={`${brand.name} vehicles`}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="container relative py-16 sm:py-20">
          <p className="eyebrow">XBG Autos · Vehicle catalogue</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">
            {brand.heading}
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-200">
            {brand.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded bg-white/10 px-4 py-2 text-sm">
              {brand.vehicles.length} configured listings
            </span>
            <span className="rounded bg-white/10 px-4 py-2 text-sm">
              {brand.name} catalogue
            </span>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="mb-8">
          <p className="eyebrow">Find your model</p>
          <h2 className="mt-2 text-3xl font-black text-[#102b46]">
            {brand.name} inventory
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-500">
            Prices and vehicle specifications are reference information taken
            from a public catalogue. They are not verified XBG Autos offers.
            Contact the seller for a current written quotation.
          </p>
        </div>

        <div className="grid gap-3 rounded-xl bg-[#f5f7fa] p-4 md:grid-cols-3">
          <input
            className="field"
            placeholder={`Search ${brand.name} model...`}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            className="field"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            className="field"
            value={fuel}
            onChange={(event) => setFuel(event.target.value)}
          >
            {fuels.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="my-6 flex items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            Showing {results.length} of {brand.vehicles.length} configured
            listings
          </p>
          <button
            className="text-sm font-bold text-[#174d78]"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setFuel("All");
            }}
          >
            Reset filters
          </button>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((vehicle) => {
              const unavailable = vehicle.status
                .toLowerCase()
                .includes("out of stock");

              return (
                <article key={vehicle.ref} className="vehicle-card">
                  <div className="relative">
                    <img
                      src={vehicle.image}
                      alt={`${brand.name} ${vehicle.model}`}
                      className="h-56 w-full object-cover"
                    />

                    <span className="absolute left-3 top-3 rounded bg-[#102b46] px-3 py-1 text-xs font-bold text-white">
                      Ref: {vehicle.ref}
                    </span>

                    {unavailable && (
                      <span className="absolute right-3 top-3 rounded bg-red-700 px-3 py-1 text-xs font-bold text-white">
                        Out of stock in source
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#b18431]">
                      {brand.name}
                    </p>

                    <h3 className="mt-2 min-h-12 text-lg font-bold text-[#102b46]">
                      {vehicle.model}
                    </h3>

                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-gray-500">
                      <p>{vehicle.engine} engine</p>
                      <p>{vehicle.fuel}</p>
                      <p>{vehicle.transmission}</p>
                      <p>{vehicle.steering}</p>
                    </div>

                    <div className="mt-5 border-t pt-4">
                      {vehicle.price ? (
                        <>
                          <p className="text-xs text-gray-500">
                            Reference export price
                          </p>
                          <p className="mt-1 text-2xl font-black text-[#102b46]">
                            {vehicle.currency}{" "}
                            {vehicle.price.toLocaleString("en-US")}
                          </p>
                          {vehicle.previousPrice && (
                            <p className="mt-1 text-xs text-gray-500">
                              Previous reference price:{" "}
                              <span className="line-through">
                                {vehicle.currency}{" "}
                                {vehicle.previousPrice.toLocaleString("en-US")}
                              </span>
                            </p>
                          )}
                        </>
                      ) : (
                        <p className="text-sm font-bold text-red-700">
                          Price and availability to be confirmed
                        </p>
                      )}
                    </div>

                    <a
                      href={enquiryLink(vehicle)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary mt-5 w-full"
                    >
                      Enquire about vehicle
                    </a>

                    <p className="mt-3 text-center text-[11px] text-gray-400">
                      Reference listing · Not a confirmed offer
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed p-12 text-center text-gray-500">
            No matching {brand.name} vehicles found. Try changing your filters.
          </div>
        )}
      </section>

      <section className="bg-[#f5f7fa] py-12">
        <div className="container">
          <h2 className="text-2xl font-black text-[#102b46]">
            Need help choosing a {brand.name}?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600">
            Contact the vehicle team to request current stock information, a
            formal quotation and export documentation details.
          </p>
          <a
            href="https://wa.me/4447473293176"
            target="_blank"
            rel="noreferrer"
            className="btn-primary mt-5"
          >
            Contact XBG Autos
          </a>
        </div>
      </section>
    </>
  );
}
