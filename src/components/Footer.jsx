import React from 'react'
import { ChevronRightIcon } from "@heroicons/react/24/solid";

const Footer = () => {
    return (
        <footer className="bg-black text-gray-300 py-16 mt-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">

                {/* About Us */}
                <div>
                    <h2 className="flex items-center text-white font-semibold text-lg mb-4">
                        <span className="w-1 h-6 rounded-lg bg-blue-500 mr-2"></span>
                        About Us
                    </h2>
                    <p className="text-sm leading-relaxed">
                        Professional chauffeurs @ your Fingertips.
                        We thrive on providing consistent & reliable chauffeured car service.
                        For every reservation you make, there is a live person checking for accuracy before it's confirmed.
                    </p>
                </div>

                {/* Useful Links */}
                <nav aria-label="Useful Links">
                    <h2 className="flex items-center text-white font-semibold text-lg mb-4">
                        <span className="w-1 h-6 rounded-lg bg-blue-500 mr-2"></span>
                        Useful Links
                    </h2>
                    <ul className="space-y-2 text-sm">
                        {["Home", "About Us", "Reservations", "Contact"].map((item, idx) => (
                            <li key={idx}>
                                <a href="#" className="flex items-center hover:text-white hover:pl-1 transition-all">
                                    <ChevronRightIcon className="w-4 h-4 text-blue-500 mr-2" /> {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Policies */}
                <nav aria-label="Policies">
                    <h2 className="flex items-center text-white font-semibold text-lg mb-4">
                        <span className="w-1 h-6 rounded-lg bg-blue-500 mr-2"></span>
                        Policies
                    </h2>
                    <ul className="space-y-2 text-sm">
                        {["Terms and Conditions", "Privacy Policy", "Scope"].map((item, idx) => (
                            <li key={idx}>
                                <a href="#" className="flex items-center hover:text-white hover:pl-1 transition-all">
                                    <ChevronRightIcon className="w-4 h-4 text-blue-500 mr-2" /> {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Account Info */}
                <nav aria-label="Account Info">
                    <h2 className="flex items-center text-white font-semibold text-lg mb-4">
                        <span className="w-1 h-6 rounded-lg bg-blue-500 mr-2"></span>
                        Account Info
                    </h2>
                    <ul className="space-y-2 text-sm">
                        {["Create an Account", "Account Login", "Forgot Account Password"].map((item, idx) => (
                            <li key={idx}>
                                <a href="#" className="flex items-center hover:text-white hover:pl-1 transition-all">
                                    <ChevronRightIcon className="w-4 h-4 text-blue-500 mr-2" /> {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

            </div>

            {/* Bottom Footer */}
            <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} Black Car Service. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
