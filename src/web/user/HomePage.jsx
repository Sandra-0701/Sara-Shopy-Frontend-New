import heroImage from "../../assets/img/hero-illustration.png";
import Header from "./components/Header";
import Footer from "./components/Footer";
import DeliveryAddressForm from "./components/DeliveryAddressForm";
import {
  FaApple,
  FaGooglePlay,
  FaMotorcycle,
  FaStoreAlt,
  FaShippingFast,
  FaLeaf,
  FaHandshake,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleAddressSubmit = async (addressData) => {
    console.log("Delivery details submitted:", addressData);

    // Here you could add logic to save the address for a logged-in user
    if (user) {
      await apiRequest('/api/address', {
        method: 'POST',
        body: JSON.stringify(addressData)
      });
    }

    // Navigate to the stores page, passing the delivery address in the route state
    navigate("/stores", { state: { deliveryAddress: addressData } });
  };

  const steps = [
    {
      icon: <FaStoreAlt className="text-green-500 w-12 h-12 sm:w-16 sm:h-16" />,
      title: "SELECT LOCAL",
      desc: "Choose your neighborhood outlet — 30 minutes or less",
    },
    {
      icon: (
        <FaShippingFast className="text-yellow-400 w-12 h-12 sm:w-16 sm:h-16" />
      ),
      title: "FAST DELIVERY",
      desc: "Get your order quickly and easily",
    },
    {
      icon: <FaLeaf className="text-blue-500 w-12 h-12 sm:w-16 sm:h-16" />,
      title: "ENJOY FRESH",
      desc: "Get fresh groceries delivered daily",
    },
  ];

  return (
    <div className="font-sans bg-[#fffdf8] text-gray-800">
      {/* ===== NAVBAR ===== */}
      <Header />

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-24 flex flex-col lg:flex-row items-center justify-between">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 z-10 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
              Local Groceries,
              <br />
              Delivered in <span className="text-purple-600">30 minutes</span>
            </h1>
            <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base max-w-lg mx-auto lg:mx-0">
              Support your neighborhood. Get fresh food daily delivered right to
              your door.
            </p>

            {/* Delivery Address Form Component */}
            <DeliveryAddressForm onAddressSubmit={handleAddressSubmit} />

            <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-gray-500">
              Trusted by 1,000+ shoppers and supporting 500+ local stores
            </p>
          </div>

          {/* Right - Hero Illustration */}
          <div className="relative w-full lg:w-1/2 mt-8 sm:mt-12 lg:mt-0 flex justify-center">
            <div className="absolute -top-10 -right-20 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-purple-100 rounded-full opacity-60"></div>
            <div
              className="relative z-10 w-64 sm:w-80 lg:w-full max-w-lg mx-auto overflow-hidden drop-shadow-2xl h-64 sm:h-80 lg:h-96 rounded-[40%_60%_/_60%_40%_40%_60%]"
            >
              <img
                src={heroImage}
                alt="Delivery Illustration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-12">
            How it Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 text-center hover:shadow-xl transition-transform hover:-translate-y-2 duration-300"
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GROW YOUR BUSINESS ===== */}
      <section className="py-12 sm:py-16 bg-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-gray-900">
              Grow Your Local Business
            </h2>
            <p className="text-gray-600 mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0 text-sm sm:text-base">
              Join our network of local stores and restaurants in your area.
              Increase your revenue and grow your business with Sara Shopy.
            </p>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold flex items-center gap-3 justify-center lg:justify-start transition text-sm sm:text-base">
              <FaHandshake className="text-lg sm:text-xl" />
              Join the Partner Network
            </button>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="bg-yellow-400 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-xl flex items-center justify-center">
              <FaStoreAlt className="text-white text-5xl sm:text-6xl lg:text-8xl drop-shadow-md" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== APP DOWNLOAD ===== */}
      <section className="py-8 sm:py-12 text-center px-4">
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-3">
            <FaMotorcycle className="text-purple-600 text-3xl sm:text-4xl" />
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
              Want to become a delivery partner?
            </h2>
          </div>
          <p className="text-gray-600 max-w-md mx-auto text-sm sm:text-base">
            Join our fast-growing network of delivery riders and start earning
            today! Flexible hours, competitive pay, and a friendly team await
            you.
          </p>
        </div>
        <div>
          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
            Download our app for a better experience
          </h3>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <button className="bg-gray-900 text-white flex items-center gap-2 sm:gap-3 py-3 px-4 sm:px-6 rounded-xl hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl mx-auto sm:mx-0">
              <FaApple className="text-lg sm:text-xl" />
              <div className="text-left">
                <p className="text-xs">Download on the</p>
                <p className="font-bold text-sm sm:text-base">App Store</p>
              </div>
            </button>
            <a
              href="https://play.google.com/store/apps/details?id=com.sarashopy.rider"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-gray-900 text-white flex items-center gap-2 sm:gap-3 py-3 px-4 sm:px-6 rounded-xl hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl mx-auto sm:mx-0">
                <FaGooglePlay className="text-lg sm:text-xl" />
                <div className="text-left">
                  <p className="text-xs">Get it on</p>
                  <p className="font-bold text-sm sm:text-base">Google Play</p>
                </div>
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <Footer />
    </div>
  );
};

export default HomePage;