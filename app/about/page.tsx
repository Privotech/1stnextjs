import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">About CarHub</h1>
        <p className="text-xl text-gray-600">
          Your trusted partner in finding the perfect vehicle
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <p className="text-gray-700 text-lg mb-4">
            Founded in 2008, CarHub started with a simple mission: to
            revolutionize the way people buy and sell vehicles. What began as a
            small local dealership has grown into a trusted national platform
            serving hundreds of thousands of happy customers.
          </p>
          <p className="text-gray-700 text-lg mb-4">
            We believe that buying a car should not be complicated or stressful.
            That is why we have built a transparent, customer-focused platform
            that makes the process simple, honest, and enjoyable.
          </p>
          <p className="text-gray-700 text-lg">
            Today, CarHub is proud to offer the largest selection of verified,
            quality vehicles with exceptional customer service and unbeatable
            prices.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=600&h=400&fit=crop"
          alt="About CarHub"
          className="rounded-lg shadow-lg"
        />
      </div>

      <div className="bg-blue-50 rounded-lg p-12 mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Our Mission & Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-blue-600 mb-3">🎯 Mission</h3>
            <p className="text-gray-700">
              To provide an accessible, transparent, and customer-centric
              platform for buying and selling quality vehicles that builds trust
              and creates lasting relationships.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-green-600 mb-3">
              ✓ Integrity
            </h3>
            <p className="text-gray-700">
              We believe in complete transparency. Every vehicle is thoroughly
              inspected, and all information is verifiable. No hidden fees, no
              surprises—just honest dealing.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-purple-600 mb-3">
              💪 Excellence
            </h3>
            <p className="text-gray-700">
              We are committed to exceptional service. From our extensive
              inventory to our responsive customer support team, we exceed
              expectations every day.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
          Why Choose CarHub?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: "🔍",
              title: "Verified Inventory",
              description:
                "Every vehicle is carefully inspected and certified for quality and reliability.",
            },
            {
              icon: "💰",
              title: "Best Prices",
              description:
                "Competitive pricing with transparent costs and flexible financing options.",
            },
            {
              icon: "🤝",
              title: "Expert Support",
              description:
                "Our knowledgeable team is available 24/7 to answer your questions.",
            },
            {
              icon: "🚗",
              title: "Wide Selection",
              description:
                "Over 10,000 vehicles from all major brands and categories available.",
            },
            {
              icon: "⚡",
              title: "Fast Service",
              description:
                "Quick processing and delivery options to get you on the road faster.",
            },
            {
              icon: "🛡️",
              title: "Warranty",
              description:
                "Extended warranty options to protect your investment.",
            },
            {
              icon: "📱",
              title: "Easy Platform",
              description:
                "Intuitive website and mobile app for browsing and buying on the go.",
            },
            {
              icon: "⭐",
              title: "Trusted Reviews",
              description:
                "50,000+ verified customer reviews with average 4.8-star rating.",
            },
          ].map((benefit, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition"
            >
              <div className="text-4xl mb-3">{benefit.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-12 mb-16">
        <h2 className="text-3xl font-bold mb-10 text-center">By The Numbers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "15+", label: "Years in Business" },
            { number: "50K+", label: "Happy Customers" },
            { number: "10K+", label: "Vehicles Available" },
            { number: "24/7", label: "Customer Support" },
          ].map((stat, idx) => (
            <div key={idx}>
              <p className="text-4xl font-bold">{stat.number}</p>
              <p className="text-blue-100 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Ready to Find Your Perfect Car?
        </h2>
        <p className="text-gray-600 text-lg mb-8">
          Browse our inventory and experience the CarHub difference today
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/cars"
            className="bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition"
          >
            Browse All Vehicles
          </Link>
          <Link
            href="/contact"
            className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded font-bold hover:bg-blue-50 transition"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
