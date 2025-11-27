import { useRef, useState } from "react";
import { useParams, Link } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { placeBid, viewAuction } from "../api/auction.js";
import { useSelector } from "react-redux";
import LoadingScreen from "../components/LoadingScreen.jsx";
import { motion } from "framer-motion";
import { 
  Clock, 
  DollarSign, 
  Users, 
  Tag, 
  User, 
  Gavel, 
  TrendingUp, 
  Calendar,
  AlertCircle,
  Trophy,
  Zap
} from "lucide-react";
import { showBidPlaced, showError } from "../utils/toast";
import { triggerBidSuccessConfetti } from "../utils/animations";
import BiddingHammer from "../components/BiddingHammer";
import { getImageURL, getPlaceholderImage, getPlaceholderAvatar } from "../utils/imageUtils";

export const ViewAuction = () => {
  const { id } = useParams();
  const { user } = useSelector((state) => state.auth);
  const queryClient = useQueryClient();
  const inputRef = useRef();
  const [isHammerAnimating, setIsHammerAnimating] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["viewAuctions", id],
    queryFn: () => viewAuction(id),
    staleTime: 30 * 1000,
    keepPreviousData: true,
  });

  const placeBidMutate = useMutation({
    mutationFn: ({ bidAmount, id }) => placeBid({ bidAmount, id }),
    onSuccess: () => {
      // Start hammer animation
      setIsHammerAnimating(true);
      
      // Trigger confetti after a short delay
      setTimeout(() => {
        triggerBidSuccessConfetti();
        showBidPlaced("💰 Bid placed successfully!");
      }, 300);
      
      // Reset animation state
      setTimeout(() => {
        setIsHammerAnimating(false);
      }, 1000);
      
      queryClient.invalidateQueries({ queryKey: ["viewAuctions", id] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      if (inputRef.current) inputRef.current.value = "";
    },
    onError: (error) => {
      console.log("Error: ", error.message);
      showError(error?.response?.data?.message || "Failed to place bid");
    },
  });

  if (isLoading) return <LoadingScreen />;

  const handleBidSubmit = (e) => {
    e.preventDefault();
    let bidAmount = e.target.bidAmount.value.trim();
    placeBidMutate.mutate({ bidAmount, id });
  };

  const daysLeft = Math.ceil(
    Math.max(0, new Date(data.itemEndDate) - new Date()) / (1000 * 60 * 60 * 24)
  );
  const isActive = Math.max(0, new Date(data.itemEndDate) - new Date()) > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <main className="max-w-7xl mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Image Section */}
          <div className="space-y-4 grid grid-cols-1 place-items-center content-start">
            <div className="max-w-xl aspect-square bg-white rounded-md shadow-md border border-gray-200 overflow-hidden flex items-center justify-center">
              <img
                src={getImageURL(data.itemPhoto) || getPlaceholderImage()}
                alt={data.itemName}
                className="h-full w-full object-fill"
                onError={(e) => {
                  e.target.src = getPlaceholderImage();
                }}
              />
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-md text-xs font-medium">
                  {data.itemCategory}
                </span>
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium ${
                    isActive
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {isActive ? "Active" : "Ended"}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {data.itemName}
              </h1>
              <p className="text-gray-600 leading-relaxed">
                {data.itemDescription}
              </p>
            </div>

            {/* Pricing Info */}
            <div className="bg-white p-6 rounded-md shadow-md border border-gray-200">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-500">Starting Price</p>
                  <p className="text-lg font-semibold text-gray-900">
                    ${data.startingPrice}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Current Price</p>
                  <p className="text-2xl font-bold text-green-600">
                    ${data.currentPrice}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Total Bids</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {data.bids.length}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Time Left</p>
                  <p
                    className={`text-lg font-semibold ${
                      isActive ? "text-red-600" : "text-gray-500"
                    }`}
                  >
                    {isActive ? `${daysLeft} days` : "Ended"}
                  </p>
                </div>
              </div>
            </div>

            {/* Bid Form */}
            {data.seller._id != user.user._id && isActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl shadow-lg border border-blue-200"
              >
                <div className="flex items-center mb-4">
                  <Zap className="h-5 w-5 text-blue-600 mr-2" />
                  <h3 className="text-lg font-bold text-gray-900">Place Your Bid</h3>
                </div>
                <form onSubmit={handleBidSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="bidAmount"
                      className="block text-sm font-semibold text-gray-700 mb-2 flex items-center"
                    >
                      <DollarSign className="h-4 w-4 mr-2 text-green-600" />
                      Bid Amount (minimum: ${data.currentPrice + 1})
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 text-lg font-medium">$</span>
                      </div>
                      <input
                        type="number"
                        name="bidAmount"
                        id="bidAmount"
                        ref={inputRef}
                        min={data.currentPrice + 1}
                        step="1"
                        className="w-full pl-8 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg font-semibold"
                        placeholder={`${data.currentPrice + 1}`}
                        required
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2 flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      No maximum limit - bid as much as you want!
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={placeBidMutate.isPending}
                    className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 px-6 rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {placeBidMutate.isPending ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Placing Bid...</span>
                      </>
                    ) : (
                      <>
                        <BiddingHammer isAnimating={isHammerAnimating} size="sm" />
                        <span>Place Bid</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            )}

            {/* Seller Info */}
            <div className="bg-white p-6 rounded-md shadow-md border border-gray-200">
              <h3 className="text-lg font-semibold mb-3">Seller Information</h3>
              <p className="text-gray-900 font-medium">{data.seller.name}</p>
            </div>
          </div>
        </motion.div>

        {/* Bid History */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12"
        >
          <div className="flex items-center mb-6">
            <Trophy className="h-6 w-6 text-yellow-500 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Bid History</h2>
            <div className="ml-auto bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
              {data.bids.length} {data.bids.length === 1 ? 'Bid' : 'Bids'}
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
            {data.bids.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-12 text-center"
              >
                <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                  <Gavel className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-gray-500 text-lg mb-2">No bids yet!</p>
                <p className="text-gray-400 text-sm">Be the first to place a bid and start the auction</p>
              </motion.div>
            ) : (
              <div className="divide-y divide-gray-100">
                {data.bids.map((bid, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`p-6 flex justify-between items-center hover:bg-gray-50 transition-colors ${
                      index === 0 ? 'bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`rounded-full overflow-hidden border-2 ${
                        index === 0 ? 'border-green-500' : 'border-gray-300'
                      }`}>
                        <img
                          src={getImageURL(bid.bidder?.avatar) || getPlaceholderAvatar()}
                          alt={bid.bidder?.name}
                          className="w-10 h-10 object-cover"
                          onError={(e) => {
                            e.target.src = getPlaceholderAvatar();
                          }}
                        />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <p className="font-semibold text-gray-900">
                            {bid.bidder?.name}
                          </p>
                          {index === 0 && (
                            <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center">
                              <Trophy className="h-3 w-3 mr-1" />
                              Highest
                            </span>
                          )}
                        </div>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(bid.bidTime).toLocaleDateString()} at{" "}
                          {new Date(bid.bidTime).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <DollarSign className={`h-5 w-5 ${
                          index === 0 ? 'text-green-600' : 'text-gray-600'
                        }`} />
                        <p className={`text-xl font-bold ${
                          index === 0 ? 'text-green-600' : 'text-gray-900'
                        }`}>
                          {bid.bidAmount}
                        </p>
                      </div>
                      {index === 0 && (
                        <p className="text-xs text-green-600 font-medium mt-1">Leading bid</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
};
