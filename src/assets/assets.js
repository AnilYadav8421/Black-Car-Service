import img1 from '../assets/sliderImg1.jpg'
import img2 from '../assets/sliderImg2.jpg'
import img3 from '../assets/sliderImg3.jpg'
import img4 from '../assets/sliderImg4.png'
import img5 from '../assets/sliderImg5.png'
import img6 from '../assets/sliderImg6.png'

import imag1 from '../assets/slide1.jpeg';
import imag2 from '../assets/slide2.jpg';
import imag3 from '../assets/slide3.jpg';

import plane from '../assets/plane.png'
import clock from '../assets/clock.png'
import location from '../assets/location.png'
import bag from '../assets/bag.png'

export const cars = [
    { id: 1, name: "Cadillac XTC", seats: 2, img: img1 },
    { id: 2, name: "Licoln Continental", seats: 4, img: img2 },
    { id: 3, name: "Esclade", seats: 6, img: img3 },
    { id: 4, name: "Mercede-Benz S580", seats: 7, img: img4 },
    { id: 5, name: "Coach", seats: 3, img: img5 },
    { id: 6, name: "Mini-Coach", seats: 5, img: img6 },
    { id: 7, name: "Licoln Continental", seats: 8, img: img2 },
    { id: 8, name: "Esclade", seats: 10, img: img3 },
];



export const carouselData = [
    {
        image: imag1,
        text: [
            "Welcome to",
            "BLACK CAR SERVICE",
            "Professional, consistent & reliable chauffeured car service.",
            "Thank you for your Business!"
        ],
        button: "Learn More",
        url: "/aboutus"
    },
    {
        image: imag2,
        text: [
            "Book With Us",
            "Corporate Travel",
            "Weddings & Anniversaries, Proms & Graduations, Bachelor/ette Parties, Night on the Town"
        ],
        button: "Book Now",
        url: "/reserve"
    },
    {
        image: imag3,
        text: [
            "Account Features",
            "Financial Dashboard",
            "View Trip History, View Past Invoices, 256-bit Encryption"
        ],
        button: "Create Account",
        url: "/learn-more"
    }
];

export const serviceData = [
    {
        image: plane,
        heading: "Airport Transfers",
        description: "We will whisk you to & from any Airport / FBO. We track all flights. When there’s a delay, we know.",
        moreInfo: "/moreInfo",
        button: "Book/Quote",
    },
    {
        image: location,
        heading: "Point to Point",
        description: "From Any Point to Any Point in the US.",
        moreInfo: "/moreInfo",
        button: "Book/Quote",
    },
    {
        image: clock,
        heading: "Hourly as Directed",
        description: "When you have an important day with multiple stops.",
        moreInfo: "/moreInfo",
        button: "Book/Quote",
    },
    {
        image: bag,
        heading: "Corporate",
        description: "Your journey starts with us & ends with us.",
        moreInfo: "/moreInfo",
        button: "Book/Quote",
    },

]