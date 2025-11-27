import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAuction } from "../api/auction.js";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import { 
  Upload, 
  Image as ImageIcon, 
  DollarSign, 
  Calendar, 
  Tag, 
  FileText, 
  Gavel,
  Sparkles,
  CheckCircle,
  X,
  Camera,
  Zap
} from "lucide-react";
import { showAuctionCreated, showError } from "../utils/toast";
import { triggerAuctionCreatedConfetti } from "../utils/animations";
import AnimatedInput from "../components/AnimatedInput";
import AnimatedSelect from "../components/AnimatedSelect";
import AnimatedDatePicker from "../components/AnimatedDatePicker";

export const CreateAuction = () => {
  const fileInputRef = useRef();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    itemName: "",
    itemDescription: "",
    itemCategory: "",
    startingPrice: "",
    itemStartDate: "",
    itemEndDate: "",
    itemPhoto: "",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: createAuction,
    onSuccess: (data) => {
      setFormData({
        itemName: "",
        itemDescription: "",
        itemCategory: "",
        startingPrice: "",
        itemStartDate: "",
        itemEndDate: "",
        itemPhoto: "",
      });
      setError("");
      queryClient.invalidateQueries({ queryKey: ["viewAuctions"] });
      queryClient.invalidateQueries({ queryKey: ["allAuction"] });
      queryClient.invalidateQueries({ queryKey: ["myauctions"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });

      // Trigger confetti animation
      triggerAuctionCreatedConfetti();
      
      // Show enhanced toast notification
      showAuctionCreated("🎊 Auction created successfully!");
      
      // Navigate after a short delay to let animation play
      setTimeout(() => {
        navigate(`/auction/${data.newAuction._id}`);
      }, 1500);
    },
    onError: (error) => {
      const errorMessage = error?.response?.data?.message || "Something went wrong";
      setError(errorMessage);
      showError(errorMessage);
    },
  });

  const categories = [
    { value: "Electronics", label: "📱 Electronics" },
    { value: "Antiques", label: "🏺 Antiques" },
    { value: "Art", label: "🎨 Art" },
    { value: "Books", label: "📚 Books" },
    { value: "Clothing", label: "👕 Clothing" },
    { value: "Collectibles", label: "🎭 Collectibles" },
    { value: "Home & Garden", label: "🏡 Home & Garden" },
    { value: "Jewelry", label: "💎 Jewelry" },
    { value: "Musical Instruments", label: "🎸 Musical Instruments" },
    { value: "Sports", label: "⚽ Sports" },
    { value: "Toys", label: "🧸 Toys" },
    { value: "Vehicles", label: "🚗 Vehicles" },
    { value: "Other", label: "📦 Other" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const fileSizeMB = file.size / (1024 * 1024);

      if (!file.type.startsWith("image/")) {
        alert("Only image files are allowed.");
        return;
      }

      if (fileSizeMB > 5) {
        setError(`File size must be less than 5 MB.`);
        return;
      }

      setFormData((prev) => ({
        ...prev,
        itemPhoto: file,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.itemPhoto) {
      setError("Please upload an image.");
      return;
    }

    const start = new Date(formData.itemStartDate);
    const end = new Date(formData.itemEndDate);

    if (end <= start) {
      setError("End date must be after start date.");
      return;
    }

    mutate(formData);
  };

  //   today date
  const today = new Date().toISOString().split("T")[0];

  //   today+15 days
  const maxStart = new Date();
  maxStart.setDate(maxStart.getDate() + 15);
  const maxStartDate = maxStart.toISOString().split("T")[0];

  //   max end date
  let maxEndDate = "";
  if (formData.itemStartDate) {
    const end = new Date(formData.itemStartDate);
    end.setDate(end.getDate() + 15);
    maxEndDate = end.toISOString().split("T")[0];
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <motion.div 
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl mb-6 shadow-2xl"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Gavel className="w-10 h-10 text-white" />
          </motion.div>
          <motion.h1 
            className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Create New Auction
          </motion.h1>
          <motion.p 
            className="text-gray-600 text-xl font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            ✨ List your item and start earning today
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
        >
          <div className="p-6 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Item Name */}
              <AnimatedInput
                label="Item Name"
                name="itemName"
                value={formData.itemName}
                onChange={handleInputChange}
                placeholder="Enter the name of your item"
                icon={Tag}
                required
              />

              {/* Item Description */}
              <AnimatedInput
                label="Item Description"
                type="textarea"
                name="itemDescription"
                value={formData.itemDescription}
                onChange={handleInputChange}
                placeholder="Provide a detailed description of your item including condition, features, and any relevant information"
                icon={FileText}
                rows={4}
                required
              />

              {/* Category and Starting Price Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Item Category */}
                <AnimatedSelect
                  label="Category"
                  name="itemCategory"
                  value={formData.itemCategory}
                  onChange={handleInputChange}
                  options={categories}
                  placeholder="Select a category"
                  icon={Sparkles}
                  required
                />

                {/* Starting Price */}
                <AnimatedInput
                  label="Starting Price"
                  type="number"
                  name="startingPrice"
                  value={formData.startingPrice}
                  onChange={handleInputChange}
                  placeholder="Enter starting price"
                  icon={DollarSign}
                  min="1"
                  step="1"
                  required
                />
              </div>

              {/* Start and End Date Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Start Date */}
                <AnimatedDatePicker
                  label="Auction Start Date"
                  name="itemStartDate"
                  value={formData.itemStartDate}
                  onChange={handleInputChange}
                  min={today}
                  max={maxStartDate}
                  required
                />

                {/* End Date */}
                <AnimatedDatePicker
                  label="Auction End Date"
                  name="itemEndDate"
                  value={formData.itemEndDate}
                  onChange={handleInputChange}
                  min={formData.itemStartDate}
                  max={maxEndDate}
                  required
                />
              </div>

              {/* Item Photo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-4"
              >
                <label className="block text-lg font-semibold text-gray-700 mb-4 flex items-center">
                  <Camera className="h-5 w-5 mr-2 text-purple-600" />
                  Item Photo <span className="text-red-500 ml-1">*</span>
                </label>
                
                <div className="relative">
                  <input
                    type="file"
                    id="itemPhoto"
                    name="itemPhoto"
                    onChange={handleFileChange}
                    ref={fileInputRef}
                    accept="image/*"
                    className="hidden"
                  />
                  
                  {!formData.itemPhoto ? (
                    <motion.label
                      htmlFor="itemPhoto"
                      className="flex flex-col items-center justify-center w-full h-64 border-3 border-dashed border-blue-300 rounded-2xl cursor-pointer bg-gradient-to-br from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <motion.div
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Upload className="w-12 h-12 mb-4 text-blue-500" />
                        </motion.div>
                        <p className="mb-2 text-lg font-semibold text-gray-700">
                          <span className="font-bold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-sm text-gray-500">PNG, JPG, GIF up to 5MB</p>
                      </div>
                    </motion.label>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative w-full h-64 rounded-2xl overflow-hidden bg-gray-100"
                    >
                      <img
                        src={URL.createObjectURL(formData.itemPhoto)}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="flex space-x-4">
                          <motion.button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-4 py-2 bg-white/90 text-gray-800 rounded-lg font-medium hover:bg-white transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Camera className="h-4 w-4 inline mr-2" />
                            Change
                          </motion.button>
                          <motion.button
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({ ...prev, itemPhoto: "" }));
                              fileInputRef.current.value = "";
                            }}
                            className="px-4 py-2 bg-red-500/90 text-white rounded-lg font-medium hover:bg-red-500 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <X className="h-4 w-4 inline mr-2" />
                            Remove
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-2xl flex items-center space-x-3"
                >
                  <div className="flex-shrink-0">
                    <X className="h-5 w-5 text-red-500" />
                  </div>
                  <div className="font-medium">{error}</div>
                </motion.div>
              )}

              {/* Form Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex flex-col sm:flex-row justify-end gap-4 pt-8 border-t border-gray-200"
              >
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isPending}
                  className="relative overflow-hidden flex-1 sm:flex-none bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white py-5 px-10 rounded-2xl hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed font-bold transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 flex items-center justify-center space-x-3 text-lg group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {isPending ? (
                    <>
                      <motion.div 
                        className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      <span>Creating Your Auction...</span>
                    </>
                  ) : (
                    <>
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Zap className="h-6 w-6" />
                      </motion.div>
                      <span>Create Auction</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </form>
          </div>
        </motion.div>

        {/* Help Section */}
        <HelpSection />
      </main>
    </div>
  );
};

export const HelpSection = () => {
  return (
    <div className="mt-8 bg-blue-50 border border-blue-200 rounded-md p-6">
      <h3 className="text-lg font-semibold text-blue-900 mb-3">
        Tips for Creating a Successful Auction
      </h3>
      <ul className="space-y-2 text-blue-800 text-sm">
        <li className="flex items-start">
          <span className="text-blue-600 mr-2">•</span>
          Use clear, high-quality photos that show your item from multiple
          angles
        </li>
        <li className="flex items-start">
          <span className="text-blue-600 mr-2">•</span>
          Write detailed descriptions including condition, dimensions, and any
          flaws
        </li>
        <li className="flex items-start">
          <span className="text-blue-600 mr-2">•</span>
          Set a reasonable starting price to attract bidders
        </li>
        <li className="flex items-start">
          <span className="text-blue-600 mr-2">•</span>
          Choose appropriate auction duration (3-7 days typically work best)
        </li>
        <li className="flex items-start">
          <span className="text-blue-600 mr-2">•</span>
          Select the most accurate category to help buyers find your item
        </li>
      </ul>
    </div>
  );
};
