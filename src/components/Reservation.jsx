import React from 'react'

const Reservation = () => {
    return (
        <div id="reservation-section">
            {/* Header */}
            <div className="text-center py-14">
                <h1 className="text-4xl md:text-5xl text-black font-medium">Book Your Reservation</h1>
                <div className="w-20 h-1 bg-black mx-auto mt-4 rounded"></div>
            </div>

            {/* Form + Map Section */}
            <div className="flex justify-center items-start bg-gray-50 px-4 sm:px-8 py-10">
                <div className="flex flex-col lg:flex-row bg-white shadow-xl rounded-xl overflow-hidden max-w-6xl w-full">

                    {/* Left Side - Form */}
                    <div className="lg:w-1/2 w-full p-6 md:p-8">
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">New Reservation</h2>
                        <button className="text-blue-600 mb-6 hover:underline">Log in</button>

                        <form className="space-y-6">
                            {/* Step 1 */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-700">Step 1: Ride Info</h3>

                                {/* Service Type */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-600">Select Service Type</label>
                                    <select required className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400">
                                        <option value="">Airport Pickup</option>
                                        <option value="corporate">Corporate</option>
                                        <option value="hourly">Hourly as Directed</option>
                                    </select>
                                </div>

                                {/* Date + Time */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600">Pick-Up Date</label>
                                        <input type="date" required className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600">Pick-Up Time</label>
                                        <input type="time" required className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400" />
                                    </div>
                                </div>

                                {/* Pickup */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-600">Pick-Up Location / Airport</label>
                                    <input type="text" placeholder="Enter Airport or Address" required className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400" />
                                </div>

                                {/* Drop-off */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-600">Drop-off Location</label>
                                    <input type="text" placeholder="Enter Address" required className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400" />
                                    <button type="button" className="text-blue-600 text-sm hover:underline mt-1">+ Add Stop</button>
                                </div>

                                {/* Passengers + Luggage */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600">Number of Passengers</label>
                                        <input type="number" min="1" defaultValue="1" className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600">Luggage Count</label>
                                        <input type="number" min="0" defaultValue="0" className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400" />
                                    </div>
                                </div>

                                <label className="flex items-center space-x-2 text-gray-600 text-sm">
                                    <input type="checkbox" />
                                    <span>Add Child Seat</span>
                                </label>
                            </div>

                            {/* Step 2 & 3 */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">Step 2: Select Vehicle</h3>
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-gray-700">Step 3: Final Details</h3>
                            </div>

                            <p className="text-xs text-gray-500">
                                By reserving you agree to our <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
                            </p>
                        </form>
                    </div>

                    {/* Right Side - Map */}
                    <div className="lg:w-1/2 w-full h-64 sm:h-80 lg:h-auto">
                        <iframe
                            title="Map Location"
                            className="w-full h-full border-0"
                            src="https://www.openstreetmap.org/export/embed.html?bbox=-74.006%2C40.7128%2C-73.906%2C40.8128&layer=mapnik&marker=40.7128,-74.006"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Reservation
