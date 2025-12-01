import { useState, useEffect } from "react";
import { FiX, FiUpload, FiPackage, FiTag, FiPlus } from "react-icons/fi";

export default function AddProductModal({ closeModal }) {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  
  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    subcategoryId: "",
    brandId: "", 
    description: "",
    quantity: "",  // New field
    unit: "g",     // New field with default value
    mrp: "",       // New field
    images: []
  });
  
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreviews, setImagePreviews] = useState([]);

  // Fetch categories when component mounts
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/categories`);
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, [API_BASE_URL]);

  // Fetch brands when component mounts
  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/brands/list`);
        const data = await response.json();
        setBrands(data);
      } catch (error) {
        console.error("Error fetching brands:", error);
      }
    };

    fetchBrands();
  }, [API_BASE_URL]);

  // Fetch subcategories when categoryId changes
  useEffect(() => {
    if (!formData.categoryId) {
      setSubcategories([]);
      return;
    }

    const fetchSubcategories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/subcategories/${formData.categoryId}/subcategories`);
        const data = await response.json();
        setSubcategories(data);
      } catch (error) {
        console.error("Error fetching subcategories:", error);
      }
    };

    fetchSubcategories();
  }, [formData.categoryId, API_BASE_URL]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setFormData(prev => ({ 
        ...prev, 
        images: [...prev.images, ...files]
      }));

      // Create previews for all new images
      files.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreviews(prev => [...prev, reader.result]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = "Product name is required";
    if (!formData.categoryId) newErrors.categoryId = "Please select a category";
    if (!formData.subcategoryId) newErrors.subcategoryId = "Please select a subcategory";
    // Brand is now optional, so we don't validate it
    if (!formData.quantity || formData.quantity <= 0) newErrors.quantity = "Please enter a valid quantity";
    if (!formData.mrp || formData.mrp <= 0) newErrors.mrp = "Please enter a valid MRP";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      // Prepare form data
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("categoryId", formData.categoryId);
      formDataToSend.append("subcategoryId", formData.subcategoryId);
      // Only append brandId if it exists
      if (formData.brandId) {
        formDataToSend.append("brandId", formData.brandId);
      }
      formDataToSend.append("description", formData.description);
      // Add new fields
      formDataToSend.append("quantity", formData.quantity);
      formDataToSend.append("unit", formData.unit);
      formDataToSend.append("mrp", formData.mrp);
      
      // Append all images
      formData.images.forEach((image, index) => {
        formDataToSend.append(`images`, image);
      });

      const response = await fetch(`${API_BASE_URL}/api/admin/products/add`, {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Product added successfully!");
        closeModal();
      } else {
        alert("❌ Error: " + (data.message || "Failed to add product"));
      }
    } catch (error) {
      console.error("Error adding product:", error);
      alert("⚠️ Something went wrong while adding the product!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50 p-2 sm:p-4">
      <div className="bg-gray-900/95 backdrop-blur-md rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-gray-800 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-800">
          <h3 className="text-lg sm:text-xl font-semibold text-white">Add New Product</h3>
          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-white transition-colors p-1"
          >
            <FiX size={20} sm:size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:gap-6">
            

            {/* Brand */}
            <div>
              <label className="block text-gray-400 mb-1 sm:mb-2 text-sm sm:text-base">Brand (Optional)</label>
              <div className="relative">
                <FiTag className="absolute left-3 top-2.5 sm:top-3 text-gray-500 text-sm sm:text-base" />
                <select
                  name="brandId"
                  value={formData.brandId}
                  onChange={handleInputChange}
                  className={`w-full bg-gray-800/50 backdrop-blur-sm text-white border rounded-lg pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:border-yellow-500 appearance-none ${
                    errors.brandId ? "border-red-500" : "border-gray-700"
                  }`}
                >
                  <option value="">Select brand (optional)</option>
                  {brands.map(brand => (
                    <option key={brand._id} value={brand._id}>{brand.name}</option>
                  ))}
                </select>
              </div>
              {errors.brandId && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.brandId}</p>}
            </div>

            {/* Product Name */}
            <div>
              <label className="block text-gray-400 mb-1 sm:mb-2 text-sm sm:text-base">Product Name</label>
              <div className="relative">
                <FiPackage className="absolute left-3 top-2.5 sm:top-3 text-gray-500 text-sm sm:text-base" />
                <input
                  type="text"
                  name="name"
                  placeholder="Enter product name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full bg-gray-800/50 backdrop-blur-sm text-white border rounded-lg pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:border-yellow-500 ${
                    errors.name ? "border-red-500" : "border-gray-700"
                  }`}
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Category and Subcategory in a row on larger screens */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {/* Category */}
              <div>
                <label className="block text-gray-400 mb-1 sm:mb-2 text-sm sm:text-base">Category</label>
                <div className="relative">
                  <FiTag className="absolute left-3 top-2.5 sm:top-3 text-gray-500 text-sm sm:text-base" />
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleInputChange}
                    className={`w-full bg-gray-800/50 backdrop-blur-sm text-white border rounded-lg pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:border-yellow-500 appearance-none ${
                      errors.categoryId ? "border-red-500" : "border-gray-700"
                    }`}
                  >
                    <option value="">Select category</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                {errors.categoryId && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.categoryId}</p>}
              </div>

              {/* Subcategory */}
              <div>
                <label className="block text-gray-400 mb-1 sm:mb-2 text-sm sm:text-base">Subcategory</label>
                <div className="relative">
                  <FiTag className="absolute left-3 top-2.5 sm:top-3 text-gray-500 text-sm sm:text-base" />
                  <select
                    name="subcategoryId"
                    value={formData.subcategoryId}
                    onChange={handleInputChange}
                    disabled={!formData.categoryId}
                    className={`w-full bg-gray-800/50 backdrop-blur-sm text-white border rounded-lg pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:border-yellow-500 appearance-none ${
                      errors.subcategoryId ? "border-red-500" : "border-gray-700"
                    } ${!formData.categoryId ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <option value="">Select subcategory</option>
                    {subcategories.map(sub => (
                      <option key={sub._id} value={sub._id}>{sub.name}</option>
                    ))}
                  </select>
                </div>
                {errors.subcategoryId && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.subcategoryId}</p>}
              </div>
            </div>

            {/* Quantity and Unit in a row */}
            <div>
              <label className="block text-gray-400 mb-1 sm:mb-2 text-sm sm:text-base">Quantity</label>
              <div className="flex">
                <input
                  type="number"
                  name="quantity"
                  placeholder="Enter quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  className={`flex-1 bg-gray-800/50 backdrop-blur-sm text-white border rounded-l-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:border-yellow-500 ${
                    errors.quantity ? "border-red-500" : "border-gray-700"
                  }`}
                />
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleInputChange}
                  className="bg-gray-800/50 backdrop-blur-sm text-white border rounded-r-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:border-yellow-500 border-gray-700"
                >
                  <option value="g">g</option>
                  <option value="kg">kg</option>
                  <option value="ml">ml</option>
                  <option value="L">L</option>
                </select>
              </div>
              {errors.quantity && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.quantity}</p>}
            </div>

            {/* MRP */}
            <div>
              <label className="block text-gray-400 mb-1 sm:mb-2 text-sm sm:text-base">MRP</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 sm:top-3 text-gray-500 text-sm sm:text-base">₹</span>
                <input
                  type="number"
                  name="mrp"
                  placeholder="Enter MRP"
                  value={formData.mrp}
                  onChange={handleInputChange}
                  className={`w-full bg-gray-800/50 backdrop-blur-sm text-white border rounded-lg pl-7 sm:pl-8 pr-3 sm:pr-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:border-yellow-500 ${
                    errors.mrp ? "border-red-500" : "border-gray-700"
                  }`}
                />
              </div>
              {errors.mrp && <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.mrp}</p>}
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-400 mb-1 sm:mb-2 text-sm sm:text-base">Description</label>
              <textarea
                name="description"
                placeholder="Enter product description"
                value={formData.description}
                onChange={handleInputChange}
                rows="4"
                className="w-full bg-gray-800/50 backdrop-blur-sm text-white border border-gray-700 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base focus:outline-none focus:border-yellow-500 resize-none"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-gray-400 mb-1 sm:mb-2 text-sm sm:text-base">Product Images</label>
              <div className="flex flex-wrap gap-2 sm:gap-4 mb-4">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="relative">
                    <img 
                      src={preview} 
                      alt={`Product preview ${index + 1}`} 
                      className="w-16 h-16 sm:w-24 sm:h-24 object-cover rounded-lg border border-gray-700" 
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-1 sm:-top-2 -right-1 sm:-right-2 bg-red-500 text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center"
                    >
                      <FiX size={10} sm:size={14} />
                    </button>
                  </div>
                ))}
                <label className="w-16 h-16 sm:w-24 sm:h-24 bg-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden border border-gray-700 flex items-center justify-center cursor-pointer hover:bg-gray-700/50 transition-colors">
                  <FiPlus className="text-gray-500" size={20} sm:size={24} />
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-gray-500 text-xs sm:text-sm">Click the plus icon to add images</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 mt-6 sm:mt-8">
            <button
              type="button"
              onClick={closeModal}
              className="w-full sm:w-auto px-4 sm:px-6 py-2 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800/50 backdrop-blur-sm transition-colors text-sm sm:text-base"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-4 sm:px-6 py-2 rounded-lg bg-yellow-500 text-black font-medium hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              {isSubmitting ? "Adding..." : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}