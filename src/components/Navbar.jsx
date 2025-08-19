import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import { Menu, X } from "lucide-react";
import phone from "../assets/phone.png";
import yelp from "../assets/yelp.png";
import google from "../assets/google.png";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: "Home", path: "/", type: "router" },
        { name: "Cars", path: "/cars", type: "router" },
        { name: "About", path: "/aboutus", type: "router" },
        { name: "Reservations", path: "reservation-section", type: "scroll" },
        { name: "Contact", path: "contact-section", type: "scroll" },
    ];

    return (
        <div className="bg-black text-white fixed top-0 left-0 w-full z-50 text-sm sm:text-base">
            {/* Contact Section */}
            <div className="flex flex-col sm:flex-row justify-between items-center px-4 sm:px-8 py-2 text-xs sm:text-sm max-w-7xl mx-auto">
                <div className="flex flex-wrap gap-2 items-center">
                    <img src={phone} alt="Call us" className="w-5 sm:w-6" />
                    <a href="tel:12025059000" className="hover:underline">
                        1(202)505-9000
                    </a>
                    <a href="tel:18004207030" className="hover:underline">
                        1(800)420-7030
                    </a>
                    <span>Fax: 1(202)938-3810</span>
                </div>
                <div className="flex gap-2 sm:gap-3 items-center mt-2 sm:mt-0">
                    <p>Rate us on</p>
                    <img src={yelp} alt="Yelp" className="w-4 sm:w-4" />
                    <img src={google} alt="Google" className="w-4 sm:w-4" />
                </div>
            </div>

            {/* Navbar */}
            <div className="flex justify-between items-center px-4 sm:px-6 py-2 max-w-7xl mx-auto">
                <Link to={"/"}>
                    <h1 className="text-xl sm:text-2xl font-bold">BLACK CAR SERVICE</h1>
                </Link>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-6 lg:gap-8">
                    {links.map((link) => (
                        <li key={link.name}>
                            {link.type === "router" ? (
                                <Link to={link.path} className="hover:text-red-500">
                                    {link.name}
                                </Link>
                            ) : (
                                <ScrollLink
                                    to={link.path}
                                    smooth={true}
                                    duration={600}
                                    offset={-100}
                                    className="cursor-pointer hover:text-red-500"
                                >
                                    {link.name}
                                </ScrollLink>
                            )}
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="md:hidden bg-black px-4 py-4 space-y-4 animate-slideDown">
                    {links.map((link) =>
                        link.type === "router" ? (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="block hover:text-red-500"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ) : (
                            <ScrollLink
                                key={link.name}
                                to={link.path}
                                smooth={true}
                                duration={600}
                                offset={-100}
                                className="block cursor-pointer hover:text-red-500"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </ScrollLink>
                        )
                    )}
                </div>
            )}
        </div>
    );
};

export default Navbar;
