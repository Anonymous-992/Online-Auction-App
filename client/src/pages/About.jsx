import { Link } from "react-router";
// import { AdsComponent } from "../components/AdsComponent";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

export const About = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-900 text-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-2xl px-6 py-8 md:px-10 md:py-12"
        >
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-purple-500/40 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-500/40 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="inline-flex items-center text-xs font-semibold tracking-wide uppercase text-indigo-200 bg-indigo-500/20 border border-indigo-400/40 rounded-full px-3 py-1 mb-4">
                <span className="mr-2 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Real-time Online Bidding Platform
              </p>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3">
                About the Online Auction App
              </h1>
              <p className="text-slate-200/90 text-base md:text-lg max-w-2xl">
                This application lets users securely list items, place bids in
                real time, and track auction results with rich analytics and a
                modern, responsive UI.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="rounded-2xl bg-slate-900/60 border border-slate-700/70 p-6 shadow-lg hover:shadow-indigo-500/20 transition-shadow duration-300"
          >
            <h2 className="text-xl font-semibold mb-3 text-white">
              What this app does
            </h2>
            <p className="text-sm text-slate-200/90">
              Sellers can create auctions with images, starting price, and end
              date. Buyers browse live auctions, view rich item details, and
              place bids instantly with full history and status updates.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="rounded-2xl bg-slate-900/60 border border-slate-700/70 p-6 shadow-lg hover:shadow-purple-500/20 transition-shadow duration-300"
          >
            <h2 className="text-xl font-semibold mb-3 text-white">
              How it works
            </h2>
            <ol className="space-y-2 text-sm text-slate-200/90 list-decimal list-inside">
              <li>Sign up and complete your profile.</li>
              <li>Create an auction with item details and photos.</li>
              <li>Other users place bids above the current highest price.</li>
              <li>
                When the timer ends, the highest bidder wins and the auction is
                closed.
              </li>
            </ol>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="rounded-2xl bg-slate-900/60 border border-slate-700/70 p-6 shadow-lg hover:shadow-emerald-500/20 transition-shadow duration-300"
          >
            <h2 className="text-xl font-semibold mb-3 text-white">
              Highlights
            </h2>
            <ul className="space-y-2 text-sm text-slate-200/90 list-disc list-inside">
              <li>Secure authentication and protected auction pages.</li>
              <li>Real-time bidding experience with visual feedback.</li>
              <li>Detailed bid history with user avatars.</li>
              <li>Responsive, mobile-friendly design.</li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 grid gap-8 md:grid-cols-2"
        >
          <div className="rounded-2xl bg-slate-900/60 border border-slate-700/70 p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-white">
              For bidders
            </h2>
            <p className="text-sm text-slate-200/90 mb-3">
              Explore live auctions, track the current highest bid, and place
              your own bids with instant feedback. The interface clearly shows
              time remaining, bid increments, and your bidding status.
            </p>
            <p className="text-sm text-slate-200/90">
              You can also review your bidding history and quickly jump back
              into auctions you care about.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900/60 border border-slate-700/70 p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-white">
              For sellers
            </h2>
            <p className="text-sm text-slate-200/90 mb-3">
              Create auctions with detailed descriptions, categories, and
              high-quality images stored locally on the server. Track bids, see
              how interest evolves over time, and manage all your listings from
              one dashboard.
            </p>
            <p className="text-sm text-slate-200/90">
              Powerful analytics help you understand performance and optimize
              your future auctions.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 rounded-2xl bg-gradient-to-r from-indigo-500/70 via-purple-500/70 to-pink-500/60 border border-white/10 shadow-2xl p-6 md:p-8"
        >
          <h2 className="text-2xl font-bold text-white mb-2">Developer</h2>
          <p className="text-sm text-indigo-50 mb-4">
            This auction platform is designed and developed by
            <span className="font-semibold"> Asma Akbar</span>, focusing on
            clean architecture, real-world features, and a delightful user
            experience.
          </p>
          <p className="text-sm text-indigo-50 mb-4">
            It showcases secure authentication, auction workflows, analytics,
            and a modern UI stack suitable for production-ready web
            applications and academic projects alike.
          </p>
          <p className="text-sm text-indigo-50">
            Have questions or ideas? Feel free to{" "}
            <Link
              to="/contact"
              className="font-semibold underline decoration-indigo-100 hover:decoration-white"
            >
              reach out through the contact page
            </Link>
            .
          </p>
        </motion.div>
      </div>
    </div>
  );
};
