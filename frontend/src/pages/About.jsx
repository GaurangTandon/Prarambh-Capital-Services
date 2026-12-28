import { FaEye, FaBullseye, FaHandshake, FaAnchor, FaQuoteLeft } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function AboutUs() {
  return (
    <div className="min-h-screen text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Vision, Mission, Partnership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
            <FaEye className="text-4xl text-green-500 mx-auto mb-4" />
            <h4 className="text-xl font-bold mb-4 text-gray-800">Our Vision</h4>
            <p className="text-justify text-gray-700">
              Our vision is simple yet powerful, to ensure financial freedom for all. We believe that
              everyone deserves a chance to thrive. Financial security shouldn&apos;t be a privilege; it should be a right.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
            <FaBullseye className="text-4xl text-blue-500 mx-auto mb-4" />
            <h4 className="text-xl font-bold mb-4 text-gray-800">Our Mission</h4>
            <p className="text-justify text-gray-700">
              With personalized guidance and transparent strategies, we cut through the noise. We turn confusion into clarity.
              Our mission is to build trust and foster education, creating an everlasting partnership with our clients.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
            <FaHandshake className="text-4xl text-yellow-500 mx-auto mb-4" />
            <h4 className="text-xl font-bold mb-4 text-gray-800">Lasting Partnership</h4>
            <p className="text-justify text-gray-700">
              Together, we will navigate the financial landscape. Together, we will invest in brighter futures.
              We&apos;re here to unlock your financial potential and help you achieve your aspirations—because your success is our success.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
