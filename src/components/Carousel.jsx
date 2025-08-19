import React, { useState, useEffect, useRef } from "react";
import { carouselData } from "../assets/assets";

const Carousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [fadeState, setFadeState] = useState("fade-in");
    const timeoutRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setFadeState("fade-out");

            timeoutRef.current = setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % carouselData.length);
                setFadeState("fade-in");
            }, 800); 
        }, 4000);

        return () => {
            clearInterval(interval);
            clearTimeout(timeoutRef.current);
        };
    }, []);

    return (
        <div className="relative w-screen h-screen overflow-hidden">
            {carouselData.map((item, index) => (
                <div
                    key={index}
                    className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ${index === currentIndex && fadeState === "fade-in"
                            ? "opacity-100 z-20"
                            : index === currentIndex && fadeState === "fade-out"
                                ? "opacity-0 z-10"
                                : "opacity-0"
                        }`}
                >
                    <img
                        src={item.image}
                        alt={`Slide ${index}`}
                        className="w-full h-full object-cover"
                    />

                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black/50"></div>

                    {/* Text + Button */}
                    {index === currentIndex && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6">
                            {item.text.map((line, i) => (
                                <p
                                    key={i}
                                    className={`text-white mb-3 transition-all duration-700 ${fadeState === "fade-in"
                                            ? "opacity-100 translate-y-0"
                                            : "opacity-0 translate-y-5"
                                        } ${i === 0
                                            ? "text-base sm:text-xl md:text-2xl font-light tracking-widest uppercase"
                                            : i === 1
                                                ? "text-2xl sm:text-4xl md:text-6xl font-extrabold drop-shadow-lg max-w-3xl"
                                                : "text-sm sm:text-lg md:text-xl font-medium text-gray-200 max-w-2xl"
                                        }`}
                                    style={{ transitionDelay: `${i * 200}ms` }}
                                >
                                    {line}
                                </p>
                            ))}

                            <a href={item.url} aria-label={`Go to ${item.button}`}>
                                <button
                                    className={`mt-6 sm:mt-8 px-6 sm:px-8 py-2 sm:py-3 border-2 border-white text-white text-sm sm:text-lg font-semibold rounded-lg hover:bg-white hover:text-black transition-all duration-700 ${fadeState === "fade-in"
                                            ? "opacity-100 translate-y-0"
                                            : "opacity-0 translate-y-5"
                                        }`}
                                    style={{ transitionDelay: `${item.text.length * 200}ms` }}
                                >
                                    {item.button}
                                </button>
                            </a>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Carousel;
