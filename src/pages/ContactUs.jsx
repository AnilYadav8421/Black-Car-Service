import React from 'react'
import { PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/solid";

const ContactUs = () => {
    return (
        <div
            id="contact-section"
            className="mt-6 px-6 md:px-16 min-h-screen flex flex-col justify-center items-center"
        >
            {/* Heading */}
            <div className="text-black text-center py-10">
                <h1 className="text-4xl md:text-5xl font-medium">Contact Us</h1>
                <div className="w-20 h-1 bg-black mx-auto mt-4 rounded"></div>
            </div>

            {/* Paragraph */}
            <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto text-center mb-12 px-2">
                We will be happy to accommodate your in-style Transportation.
                By texting <span className="font-semibold">BLACK CAR SERVICE</span> at{" "}
                <span className="font-semibold">(202) 505-9000</span>, you agree to
                receive Account notifications messages from BLACK CAR SERVICE.
                Reply <span className="font-semibold">STOP</span> to opt-out; Reply{" "}
                <span className="font-semibold">HELP</span> for support.
                Message & data rates may apply; Messaging frequency may vary.
                Visit{" "}
                <a
                    href="https://blkcarsvc.com/privacy.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                >
                    Privacy Policy
                </a>{" "}
                and{" "}
                <a
                    href="https://blkcarsvc.com/terms.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                >
                    Terms of Service
                </a>.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-12 w-full max-w-3xl mx-auto text-center">
                {/* Phone Section */}
                <div>
                    <div className="flex justify-center items-center gap-2 text-black font-semibold text-lg mb-2">
                        <PhoneIcon className="w-6 h-6 text-black" />
                        <h2>Phone No.</h2>
                    </div>
                    <p className="text-gray-700">1 (202) 505-9000</p>
                    <p className="text-gray-700">1 (800) 420-7030</p>
                </div>

                {/* Email Section */}
                <div>
                    <div className="flex justify-center items-center gap-2 text-black font-semibold text-lg mb-2">
                        <EnvelopeIcon className="w-6 h-6 text-black" />
                        <h2>E-mail</h2>
                    </div>
                    <p className="text-gray-700">admin@bcs.limo</p>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
