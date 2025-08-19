import React, { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, UserIcon } from "@heroicons/react/24/solid";
import { cars } from '../assets/assets';

const Fleet = () => {
    const [page, setPage] = useState(0);
    const itemsPerPage = 4;
    const totalPages = Math.ceil(cars.length / itemsPerPage);

    const handlePrev = () => {
        setPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
    };

    const handleNext = () => {
        setPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
    };

    return (
        <div>
            {/* Header */}
            <div className="text-black text-center py-14">
                <h1 className="text-4xl md:text-5xl font-medium">Our Fleet</h1>
                <div className="w-20 h-1 bg-black mx-auto mt-4 rounded"></div>
                <p className="text-center text-gray-600 mt-4 text-lg">
                    Please reach out for a detailed quote.
                </p>
            </div>

            {/* Mobile View → Horizontal Scroll */}
            <div className="block md:hidden px-4">
                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4">
                    {cars.map((product) => (
                        <div
                            key={product.id}
                            className="min-w-[250px] bg-white rounded-lg shadow-md p-4 text-center flex flex-col snap-center"
                        >
                            <img
                                src={product.img}
                                alt={product.name}
                                className="w-full h-20 object-contain rounded-md mb-3"
                            />
                            <h3 className="text-lg font-semibold">{product.name}</h3>

                            <div className="flex justify-center items-center gap-1 text-gray-600 mt-2">
                                <UserIcon className="w-5 h-5" />
                                <span>{product.seats} Seats</span>
                            </div>

                            <button className="mt-auto bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                                Book Now
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Desktop/Tablet → Carousel */}
            <div className="hidden md:block relative w-full max-w-7xl mx-auto overflow-hidden px-4">
                <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{
                        transform: `translateX(-${page * (100 / totalPages)}%)`,
                        width: `${totalPages * 100}%`
                    }}
                >
                    {Array.from({ length: totalPages }).map((_, pageIndex) => (
                        <div
                            key={pageIndex}
                            className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full flex-shrink-0 px-2"
                            style={{ width: `${100 / totalPages}%` }}
                        >
                            {cars
                                .slice(pageIndex * itemsPerPage, pageIndex * itemsPerPage + itemsPerPage)
                                .map((product) => (
                                    <div
                                        key={product.id}
                                        className="bg-white rounded-lg shadow-md p-4 text-center flex flex-col"
                                    >
                                        <img
                                            src={product.img}
                                            alt={product.name}
                                            className="w-full h-48 object-contain rounded-md mb-3"
                                        />
                                        <h3 className="text-lg font-semibold">{product.name}</h3>

                                        <div className="flex justify-center items-center gap-1 text-gray-600 mt-2">
                                            <UserIcon className="w-5 h-5" />
                                            <span>{product.seats} Seats</span>
                                        </div>

                                        <button className="mt-auto bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                                            Book Now
                                        </button>
                                    </div>
                                ))}
                        </div>
                    ))}
                </div>

                {/* Arrows */}
                <button
                    onClick={handlePrev}
                    aria-label="Previous"
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white rounded-full shadow p-2 hover:bg-gray-100"
                >
                    <ChevronLeftIcon className="w-6 h-6" />
                </button>

                <button
                    onClick={handleNext}
                    aria-label="Next"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white rounded-full shadow p-2 hover:bg-gray-100"
                >
                    <ChevronRightIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

export default Fleet;
