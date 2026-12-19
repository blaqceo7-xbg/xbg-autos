"use client";

import { useMemo, useState } from "react";
import { vehicles } from "@/data/vehicles";
import VehicleCard from "@/components/VehicleCard";

export default function VehicleSearch() {
  const [term, setTerm] = useState("");
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");

  const results = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const searchText = `${vehicle.brand} ${vehicle.model}`.toLowerCase();

      return (
        searchText.includes(term.toLowerCase()) &&
        (brand === "All" || vehicle.brand === brand) &&
        (category === "All" || vehicle.category === category)
      );
    });
  }, [term, brand, category]);

  return (
    <section>
      <div className="grid gap-3 rounded-xl bg-[#f3f6f9] p-4 md:grid-cols-3">
        <input
          className="field"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search vehicle or model"
        />

        <select
          className="field"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          <option>All</option>
          <option>Mercedes-Benz</option>
          <option>Toyota</option>
          <option>Mitsubishi</option>
          <option>Suzuki</option>
          <option>Iveco</option>
          <option>Sinotruk</option>
        </select>

        <select
          className="field"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>Sedan</option>
          <option>SUV</option>
          <option>Pickup</option>
          <option>Truck</option>
        </select>
      </div>

      <div className="my-6 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {results.length} vehicle(s) found
        </p>
        <button
          onClick={() => {
            setTerm("");
            setBrand("All");
            setCategory("All");
          }}
          className="text-sm font-bold text-[#174d78]"
        >
          Clear filters
        </button>
      </div>

      {results.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed p-12 text-center text-gray-500">
          No matching vehicles found. Try another search.
        </div>
      )}
    </section>
  );
}
