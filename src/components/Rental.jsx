import React from "react";

function Rental() {
  return (
    <section className="flex justify-around bg-red-500 p-6 gap-6">
      <div className="bg-white p-4 basis-[90%]">
        <h1 className="font-bold">PICK-UP LOCATION</h1>
        <input
          className="border w-full"
          type="text"
          placeholder="Enter pick-up location or delivery address"
        />
        <div className="flex gap-2">
          <div>
            <h1 className="font-bold">PICK-UP DATE & TIME</h1>
            <div className="flex justify-around gap-2">
              <input type="date" className="border" />
              <input type="text" className="border" />
            </div>
          </div>
          <div>
            <h1 className="font-bold">DROP-OFF DATE & TIME</h1>
            <div className="flex justify-around gap-2">
              <input type="date" className="border" />
              <input type="text" className="border" />
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <div>Driver's Age:25+</div>
          <div>Residency:US</div>
          <div>Apply Wizard Number</div>
          <div>Add Discount</div>
        </div>
        <button className="w-full bg-red-500 p-2 text-white font-xl">
          Show Vehicles
        </button>
      </div>

      <div className="text-white ">
        <h1 className="text-5xl font-bold">BOOK YOUR CAR RENTAL</h1>
        <h2 className="text-3xl">
          Premium cars.Seamless Service.Smarter ways to hit the road.
        </h2>
      </div>
    </section>
  );
}

export default Rental;
