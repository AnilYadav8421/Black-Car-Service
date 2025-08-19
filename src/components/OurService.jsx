import React from 'react'
import { serviceData } from '../assets/assets'

const OurService = () => {
    return (
        <div>
            {/* Section Heading */}
            <div className="bg-black text-white text-center py-14">
                <h1 className="text-4xl md:text-5xl font-medium">Our Service</h1>
                <div className="w-20 h-1 bg-white mx-auto mt-4 rounded"></div>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 py-10 md:py-16 max-w-7xl mx-auto">
                {serviceData.map((service, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transform transition hover:scale-105 hover:shadow-2xl duration-300"
                    >
                        <img
                            src={service.image}
                            alt={service.heading}
                            className="w-16 h-16 mb-4 object-contain"
                        />
                        <h2 className="text-xl md:text-2xl font-semibold mb-2">
                            {service.heading}
                        </h2>
                        <div className="w-12 h-1 bg-black mb-4 rounded"></div>
                        <p className="text-gray-600 mb-6">{service.description}</p>

                        <a
                            href={service.moreInfo}
                            className="text-blue-600 mb-4 hover:underline"
                        >
                            More Info
                        </a>

                        <button className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                            {service.button}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default OurService
