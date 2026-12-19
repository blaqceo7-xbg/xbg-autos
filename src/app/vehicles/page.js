import VehicleSearch from "@/components/VehicleSearch";

export const metadata = {
  title: "Vehicle Catalogue | XBG Autos",
};

export default function VehiclesPage() {
  return (
    <div className="container section">
      <p className="eyebrow">Our catalogue</p>
      <h1 className="mt-2 text-4xl font-black text-[#102b46]">
        Vehicles available for enquiry
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-gray-600">
        Search vehicle listings by model, manufacturer and category. Confirm
        stock, final pricing, taxes and export costs before ordering.
      </p>

      <div className="mt-9">
        <VehicleSearch />
      </div>
    </div>
  );
}
