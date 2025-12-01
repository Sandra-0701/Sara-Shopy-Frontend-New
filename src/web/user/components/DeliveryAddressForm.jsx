import { useState, useEffect } from "react";
import { apiRequest } from "../../utils/api";

const DeliveryAddressForm = ({ onAddressSubmit }) => {
  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "", // Add this field
    phone: "", // Add this field
    houseName: "",
    addressLine1: "", // Changed from "address" to match schema
    landmark: "", // Add this field
    district: "",
    panchayath: "",
    pincode: "",
    addressType: "Home", // Add this field
  });

  const [districts, setDistricts] = useState([]);
  const [panchayaths, setPanchayaths] = useState([]);
  const [pincodes, setPincodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Fetch all districts on component mount
  useEffect(() => {
    const fetchDistricts = async () => {
      try {
        // Using the endpoint from your existing backend routes
        const response = await apiRequest("/api/admin/districts/list");
        const data = await response.json();
        setDistricts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching districts:", error);
        setLoading(false);
      }
    };

    fetchDistricts();
  }, []);

  // Update panchayaths and pincodes when a district is selected
  useEffect(() => {
    if (deliveryDetails.district) {
      // Find the full district object from the list
      const selectedDistrict = districts.find(
        (d) => d.District === deliveryDetails.district
      );
      if (selectedDistrict) {
        setPanchayaths(selectedDistrict.Panchayaths || []);
        setPincodes(selectedDistrict.PinCodes || []);
      }
      // Reset dependent fields when district changes
      setDeliveryDetails((prev) => ({
        ...prev,
        panchayath: "",
        pincode: "",
      }));
    } else {
      // Clear fields if no district is selected
      setPanchayaths([]);
      setPincodes([]);
    }
  }, [deliveryDetails.district, districts]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Call the function passed from the parent (HomePage)
      await onAddressSubmit(deliveryDetails);
    } catch (error) {
      console.error("Error submitting address:", error);
      // You could add error handling here, like showing a toast notification
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 max-w-xl mx-auto lg:mx-0 border border-purple-200 mt-6">
        <div className="flex justify-center items-center h-32">
          <div className="text-lg font-semibold text-gray-600">Loading delivery options...</div>
        </div>
      </div>
    );
  }

  return (
 <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 max-w-xl mx-auto lg:mx-0 border border-purple-200 mt-6">
      <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
        Enter Delivery Details
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Add Name and Phone fields */}
        <input
          type="text"
          name="name"
          value={deliveryDetails.name}
          onChange={handleInputChange}
          placeholder="Your Name"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-purple-500 text-sm"
          required
        />

        <input
          type="tel"
          name="phone"
          value={deliveryDetails.phone}
          onChange={handleInputChange}
          placeholder="Phone Number"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-purple-500 text-sm"
          required
        />

        {/* House Name */}
        <input
          type="text"
          name="houseName"
          value={deliveryDetails.houseName}
          onChange={handleInputChange}
          placeholder="House Name / Flat No."
          className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-purple-500 text-sm"
          required
        />

        {/* Address - changed name to addressLine1 */}
        <textarea
          name="addressLine1"
          value={deliveryDetails.addressLine1}
          onChange={handleInputChange}
          placeholder="Street Address"
          rows="2"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-purple-500 text-sm resize-none"
          required
        />

        {/* Landmark */}
        <input
          type="text"
          name="landmark"
          value={deliveryDetails.landmark}
          onChange={handleInputChange}
          placeholder="Landmark (Optional)"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-purple-500 text-sm"
        />

        {/* District */}
        <select
          name="district"
          value={deliveryDetails.district}
          onChange={handleInputChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-purple-500 text-sm"
          required
        >
          <option value="">Select District</option>
          {districts.map((district, index) => (
            <option key={index} value={district.District}>
              {district.District}
            </option>
          ))}
        </select>

        {/* Panchayath */}
        <select
          name="panchayath"
          value={deliveryDetails.panchayath}
          onChange={handleInputChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-purple-500 text-sm"
          required
          disabled={!deliveryDetails.district}
        >
          <option value="">Select Panchayath</option>
          {panchayaths.map((panchayath, index) => (
            <option key={index} value={panchayath}>
              {panchayath}
            </option>
          ))}
        </select>

        {/* Pincode */}
        <select
          name="pincode"
          value={deliveryDetails.pincode}
          onChange={handleInputChange}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:border-purple-500 text-sm"
          required
          disabled={!deliveryDetails.district}
        >
          <option value="">Select Pincode</option>
          {pincodes.map((pincode, index) => (
            <option key={index} value={pincode}>
              {pincode}
            </option>
          ))}
        </select>

        {/* Address Type */}
        <div className="flex gap-4">
          {['Home', 'Work', 'Other'].map(type => (
            <label key={type} className="flex items-center">
              <input
                type="radio"
                name="addressType"
                value={type}
                checked={deliveryDetails.addressType === type}
                onChange={handleInputChange}
                className="mr-2"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-yellow-400 hover:bg-yellow-300 px-6 py-3 rounded-lg font-bold text-gray-900 transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={submitting}
        >
          {submitting ? "Processing..." : "Find Local Stores"}
        </button>
      </form>
    </div>
  );
};

export default DeliveryAddressForm;