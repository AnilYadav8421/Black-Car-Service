import React, { useState, useMemo } from "react";
import { cars } from "../assets/assets";
import { Users, Fuel, Gauge, CarFront } from "lucide-react"; // icons

const AllCars = () => {
    // filters
    const [fuelFilter, setFuelFilter] = useState("All");
    const [transmissionFilter, setTransmissionFilter] = useState("All");
    const [seatFilter, setSeatFilter] = useState("All");

    // filtering logic with useMemo for performance
    const filteredCars = useMemo(() => {
        return cars.filter((car) => {
            return (
                (fuelFilter === "All" || car.fuel === fuelFilter) &&
                (transmissionFilter === "All" || car.transmission === transmissionFilter) &&
                (seatFilter === "All" || car.seats.toString() === seatFilter)
            );
        });
    }, [fuelFilter, transmissionFilter, seatFilter]);

    return (
        <div className="min-h-screen pt-32 bg-gray-50 px-6 lg:px-12">
            {/* Page Heading */}
            <div className="text-2xl text-center pt-4 mb-12">
                <h1 className="text-4xl font-bold text-gray-900">All Cars</h1>
                <div className="w-20 h-1 bg-black mx-auto mt-2 rounded"></div>
            </div>

            {/* Layout with Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                {/* Filter Panel */}
                <div className="bg-white rounded-2xl shadow-md p-6 h-fit lg:col-span-1">
                    <h2 className="text-xl font-bold mb-4">Filters</h2>

                    {/* Fuel Filter */}
                    <div className="mb-6">
                        <label htmlFor="fuel" className="font-semibold text-gray-700 mb-2 block">
                            Fuel Type
                        </label>
                        <select
                            id="fuel"
                            value={fuelFilter}
                            onChange={(e) => setFuelFilter(e.target.value)}
                            className="w-full border rounded-lg p-2"
                        >
                            <option>All</option>
                            <option>Petrol</option>
                            <option>Diesel</option>
                            <option>Electric</option>
                        </select>
                    </div>

                    {/* Transmission Filter */}
                    <div className="mb-6">
                        <label htmlFor="transmission" className="font-semibold text-gray-700 mb-2 block">
                            Transmission
                        </label>
                        <select
                            id="transmission"
                            value={transmissionFilter}
                            onChange={(e) => setTransmissionFilter(e.target.value)}
                            className="w-full border rounded-lg p-2"
                        >
                            <option>All</option>
                            <option>Automatic</option>
                            <option>Manual</option>
                        </select>
                    </div>

                    {/* Seats Filter */}
                    <div className="mb-6">
                        <label htmlFor="seats" className="font-semibold text-gray-700 mb-2 block">
                            Seats
                        </label>
                        <select
                            id="seats"
                            value={seatFilter}
                            onChange={(e) => setSeatFilter(e.target.value)}
                            className="w-full border rounded-lg p-2"
                        >
                            <option>All</option>
                            <option>2</option>
                            <option>4</option>
                            <option>6</option>
                            <option>8</option>
                            <option>10</option>
                        </select>
                    </div>

                    {/* Reset Button */}
                    <button
                        onClick={() => {
                            setFuelFilter("All");
                            setTransmissionFilter("All");
                            setSeatFilter("All");
                        }}
                        className="w-full py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
                    >
                        Reset Filters
                    </button>
                </div>

                {/* Cars Grid */}
                <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredCars.length > 0 ? (
                        filteredCars.map((car) => (
                            <div
                                key={car.id}
                                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >
                                {/* Car Image */}
                                <div className="w-full h-56 bg-gray-200">
                                    <img
                                        src={car.img}
                                        alt={`${car.name} car`}
                                        className="w-full h-full object-contain"
                                    />
                                </div>

                                {/* Car Info */}
                                <div className="p-5">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                        {car.name}
                                    </h3>

                                    {/* Car Details */}
                                    <div className="grid grid-cols-2 gap-4 text-gray-600 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Users size={18} className="text-gray-500" />
                                            <span>{car.seats} Seats</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Fuel size={18} className="text-gray-500" />
                                            <span>{car.fuel}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Gauge size={18} className="text-gray-500" />
                                            <span>{car.transmission}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <CarFront size={18} className="text-gray-500" />
                                            <span>{car.type}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Button */}
                                <div className="px-5 pb-5">
                                    <button className="w-full py-2 bg-black text-white font-medium rounded-lg hover:bg-red-600 transition-colors duration-300">
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center text-gray-600 py-10">
                            <p className="text-lg font-medium">No cars match your filters 🚗</p>
                            <button
                                onClick={() => {
                                    setFuelFilter("All");
                                    setTransmissionFilter("All");
                                    setSeatFilter("All");
                                }}
                                className="mt-4 px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AllCars;
