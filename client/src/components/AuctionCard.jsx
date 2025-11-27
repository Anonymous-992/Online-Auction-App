import { Link } from "react-router";
import { motion } from "framer-motion";
import { Clock, DollarSign, Users, Eye, Tag } from "lucide-react";
import { getImageURL, getPlaceholderImage } from "../utils/imageUtils";

export default function AuctionCard({ auction }) {
  const daysLeft = Math.ceil(auction.timeLeft / (1000 * 60 * 60 * 24));
  const isEnding = daysLeft <= 1 && daysLeft > 0;
  const hasEnded = daysLeft <= 0;
  
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={getImageURL(auction.itemPhoto) || getPlaceholderImage()}
          alt={auction.itemName}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.src = getPlaceholderImage();
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Category Badge */}
        <div className="absolute top-3 right-3">
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700 flex items-center space-x-1">
            <Tag className="h-2.5 w-2.5" />
            <span>{auction.itemCategory}</span>
          </div>
        </div>
        
        {/* Status Badge */}
        {hasEnded ? (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Ended
          </div>
        ) : isEnding ? (
          <div className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold animate-pulse">
            Ending Soon
          </div>
        ) : (
          <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Active
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-bold text-xl mb-2 text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
          {auction.itemName}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {auction.itemDescription}
        </p>

        {/* Price and Stats */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2 text-gray-500">
              <DollarSign className="h-3.5 w-3.5" />
              <span className="text-sm font-medium">Current Price</span>
            </div>
            <span className="font-bold text-xl text-green-600">
              ${auction.currentPrice || auction.startingPrice}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 text-gray-500">
              <Users className="h-3.5 w-3.5" />
              <span className="text-sm">{auction.bidsCount} bids</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Clock className="h-3.5 w-3.5 text-gray-500" />
              <span className={`text-sm font-medium ${
                hasEnded ? 'text-red-600' : 
                isEnding ? 'text-orange-600' : 
                'text-gray-600'
              }`}>
                {daysLeft > 0 ? `${daysLeft}d left` : "Ended"}
              </span>
            </div>
          </div>
        </div>

        {/* Seller Info */}
        <div className="border-t border-gray-100 pt-4 mb-4">
          <p className="text-xs text-gray-500 flex items-center">
            <span className="mr-1">Seller:</span>
            <span className="font-medium text-gray-700">
              {auction?.sellerName || auction?.seller?.name}
            </span>
          </p>
        </div>

        {/* Action Button */}
        <Link to={`/auction/${auction._id}`}>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 text-sm font-semibold shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Details</span>
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}
