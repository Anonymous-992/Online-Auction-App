import AuctionCard from "../components/AuctionCard.jsx";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { dashboardStats } from "../api/auction.js";
import LoadingScreen from "../components/LoadingScreen.jsx";
import { motion } from "framer-motion";
import { 
  Gavel, 
  TrendingUp, 
  Users, 
  Clock, 
  DollarSign, 
  BarChart3, 
  Activity,
  Plus,
  ArrowRight,
  Eye
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line
} from "recharts";

const Dashboard = () => {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["stats"],
    queryFn: () => dashboardStats(),
    staleTime: 30 * 1000,
    refetchInterval: 60 * 1000, // Refetch every minute for real-time updates
    refetchIntervalInBackground: true,
  });

  if (isLoading) return <LoadingScreen />;

  const safeData = data || {
    totalAuctions: 0,
    activeAuctions: 0,
    userAuctionCount: 0,
    totalRevenue: 0,
    monthlyTrends: [],
    categoryDistribution: [],
    latestAuctions: [],
    latestUserAuctions: [],
  };

  // Process real data for charts
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const auctionTrendData = safeData.monthlyTrends.map(trend => ({
    name: monthNames[trend._id.month - 1],
    auctions: trend.auctions,
    revenue: trend.revenue
  })) || [];

  const colors = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4', '#84CC16', '#F97316'];
  
  const categoryData = safeData.categoryDistribution.map((category, index) => ({
    name: category._id || 'Unknown',
    value: category.count,
    color: colors[index % colors.length]
  })) || [];

  const statsCards = [
    {
      title: "Total Auctions",
      value: safeData.totalAuctions,
      icon: Gavel,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      change: "+12%",
      changeType: "increase"
    },
    {
      title: "Active Auctions",
      value: safeData.activeAuctions,
      icon: Activity,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
      change: "+8%",
      changeType: "increase"
    },
    {
      title: "Your Auctions",
      value: safeData.userAuctionCount,
      icon: Users,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
      change: "+23%",
      changeType: "increase"
    },
    {
      title: "Total Revenue",
      value: `$${(safeData.totalRevenue || 0).toLocaleString()}`,
      icon: DollarSign,
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
      change: "+15%",
      changeType: "increase"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
                <p className="text-gray-600">Welcome back! Here's what's happening with your auctions.</p>
              </div>
              {/* Real-time indicator */}
              <motion.div 
                className="flex items-center space-x-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200/50 shadow-sm">
                  <motion.div
                    className={`w-2 h-2 rounded-full ${isFetching ? 'bg-blue-500' : 'bg-green-500'}`}
                    animate={isFetching ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 1, repeat: isFetching ? Infinity : 0 }}
                  />
                  <span className="text-xs font-medium text-gray-600">
                    {isFetching ? 'Updating...' : 'Live Data'}
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-gradient-to-br from-white to-gray-50/50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100/50 backdrop-blur-sm overflow-hidden"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  initial={false}
                />
                
                <div className="relative z-10 flex items-start justify-between">
                  <div className="flex-1 pr-4">
                    <motion.p 
                      className="text-sm font-bold text-gray-600 mb-3 uppercase tracking-wide"
                      initial={{ opacity: 0.7 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {stat.title}
                    </motion.p>
                    <motion.p 
                      className="text-4xl font-black text-gray-900 mb-4 leading-none"
                      initial={{ scale: 1 }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {stat.value}
                    </motion.p>
                    <div className="flex items-center bg-green-50 px-3 py-2 rounded-full w-fit">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <TrendingUp className="h-4 w-4 text-green-600 mr-2" />
                      </motion.div>
                      <span className="text-sm text-green-700 font-bold">{stat.change}</span>
                      <span className="text-xs text-green-600 ml-2 font-semibold">vs last month</span>
                    </div>
                  </div>
                  <motion.div 
                    className={`p-5 rounded-2xl bg-gradient-to-br ${stat.color} shadow-xl flex-shrink-0`}
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: [0, -10, 10, 0],
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <IconComponent className="h-8 w-8 text-white drop-shadow-lg" />
                  </motion.div>
                </div>
                
                {/* Animated border */}
                <motion.div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${stat.color} rounded-b-2xl`}
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Auction Trends Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl p-6 shadow-xl border border-blue-100/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <motion.h3 
                  className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  📈 Auction Trends
                </motion.h3>
                <p className="text-base text-gray-700 font-semibold">Monthly auction activity & growth metrics</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl"
              >
                <BarChart3 className="h-5 w-5 text-white" />
              </motion.div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={auctionTrendData}>
                <defs>
                  <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.9}/>
                    <stop offset="70%" stopColor="#8B5CF6" stopOpacity={0.7}/>
                    <stop offset="100%" stopColor="#EC4899" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.6} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={12} 
                  fontWeight={500}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  fontWeight={500}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                  labelStyle={{ color: '#1e293b', fontWeight: '600' }}
                />
                <Bar 
                  dataKey="auctions" 
                  fill="url(#barFill)" 
                  radius={[10, 10, 0, 0]}
                  barSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Revenue Line Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="bg-gradient-to-br from-white to-green-50/30 rounded-2xl p-6 shadow-xl border border-green-100/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <motion.h3 
                  className="text-2xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  💰 Revenue Growth
                </motion.h3>
                <p className="text-base text-gray-700 font-semibold">Monthly revenue trends & performance</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl"
              >
                <DollarSign className="h-5 w-5 text-white" />
              </motion.div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={auctionTrendData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#10B981"/>
                    <stop offset="50%" stopColor="#059669"/>
                    <stop offset="100%" stopColor="#047857"/>
                  </linearGradient>
                  <filter id="lineGlow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.6} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={12} 
                  fontWeight={500}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  fontWeight={500}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                  labelStyle={{ color: '#1e293b', fontWeight: '600' }}
                  formatter={(value) => [`$${value?.toLocaleString() || 0}`, 'Revenue']}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="url(#revenueGradient)" 
                  strokeWidth={4}
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: '#10B981', strokeWidth: 2, fill: '#fff' }}
                  filter="url(#lineGlow)"
                  animationBegin={0}
                  animationDuration={2500}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Category Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-gradient-to-br from-white to-purple-50/30 rounded-2xl p-6 shadow-xl border border-purple-100/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <motion.h3 
                  className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  🎯 Category Distribution
                </motion.h3>
                <p className="text-base text-gray-700 font-semibold">Auction categories breakdown & analytics</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.1, rotate: -5 }}
                className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl"
              >
                <Activity className="h-5 w-5 text-white" />
              </motion.div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <defs>
                  <filter id="pieGlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={3}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={1500}
                  filter="url(#pieGlow)"
                >
                  {categoryData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color}
                      stroke={entry.color}
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                  labelStyle={{ color: '#1e293b', fontWeight: '600' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 mt-6">
              {categoryData.map((item, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center bg-white/60 backdrop-blur-sm px-3 py-2 rounded-full border border-gray-200/50 hover:shadow-md transition-all duration-200"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <motion.div 
                    className="w-3 h-3 rounded-full mr-2 shadow-sm" 
                    style={{ backgroundColor: item.color }}
                    whileHover={{ scale: 1.2 }}
                  ></motion.div>
                  <span className="text-xs font-semibold text-gray-700">{item.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* All Auctions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12"
        >
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-8 space-y-4 lg:space-y-0">
              <div>
                <h2 className="text-2xl lg:text-3xl font-black text-gray-900 flex items-center mb-2">
                  <Gavel className="h-6 w-6 lg:h-7 lg:w-7 mr-3 text-blue-600" />
                  Latest Auctions
                </h2>
                <p className="text-base lg:text-lg text-gray-700 font-semibold">Discover the newest items up for bidding</p>
              </div>
              <Link
                to="/auction"
                className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium text-sm shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                <span>View All</span>
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>

            {safeData.latestAuctions.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-gray-50 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                  <Gavel className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-500 text-lg mb-2">No auctions available</p>
                <p className="text-gray-400 text-sm">Check back later for new items</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {safeData.latestAuctions.map((auction, index) => (
                  <motion.div
                    key={auction._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <AuctionCard auction={auction} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Your Auctions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-8 space-y-4 lg:space-y-0">
              <div>
                <h2 className="text-2xl lg:text-3xl font-black text-gray-900 flex items-center mb-2">
                  <Users className="h-6 w-6 lg:h-7 lg:w-7 mr-3 text-purple-600" />
                  Your Auctions
                </h2>
                <p className="text-base lg:text-lg text-gray-700 font-semibold">Manage and track your auction listings</p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                <Link
                  to="/create"
                  className="inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-medium text-sm shadow-lg hover:shadow-xl"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  <span>Create New</span>
                </Link>
                <Link
                  to="/myauction"
                  className="inline-flex items-center justify-center px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-medium text-sm shadow-lg hover:shadow-xl"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  <span>View All</span>
                </Link>
              </div>
            </div>

            {safeData.latestUserAuctions.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                  <Plus className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-gray-900 text-lg font-semibold mb-2">Start Your Auction Journey</p>
                <p className="text-gray-500 text-sm mb-6">Create your first auction and start earning</p>
                <Link to="/create">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Create Your First Auction
                  </motion.button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {safeData.latestUserAuctions.map((auction, index) => (
                  <motion.div
                    key={auction._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <AuctionCard auction={auction} />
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

export default Dashboard;
