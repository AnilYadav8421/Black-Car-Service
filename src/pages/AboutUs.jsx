import React from "react";

const AboutUs = () => {
  return (
    <div className="min-h-screen pt-32 bg-gray-50">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          About Us
        </h1>
        <div className="w-20 h-1 bg-black mx-auto mt-4 rounded"></div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 text-gray-700 leading-relaxed space-y-6">
        <p className="text-lg font-medium text-gray-800">
          Professional chauffeurs at your fingertips.
        </p>

        <p>
          We thrive on providing consistent & reliable chauffeured car service.
          Whether it's a life event or a point-to-point transfer. To & from
          Airports or FBOs. Whether it's your Birthday party or a business
          meeting. A group lunch or an evening out. A sports game or a concert
          with family, friends & neighbors — we will be happy to accommodate
          your in-style transportation needs.
        </p>

        <p className="italic font-semibold text-gray-900">
          Thank you for your business!
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
