import { Link } from "react-router";
import { motion } from "framer-motion";

export default function Legal() {
  const legalPages = [
    {
      title: "Privacy Policy",
      description:
        "Learn how we collect, use, and protect your personal information.",
      to: "/legal/privacy-policy",
    },
    {
      title: "Terms of Service",
      description:
        "The terms and conditions governing your use of our platform.",
      to: "/legal/terms-of-service",
    },
    {
      title: "DMCA Policy",
      description: "Our policy for handling copyright infringement claims.",
      to: "/legal/dmca",
    },
    {
      title: "Code of Conduct",
      description:
        "Guidelines for respectful and appropriate behavior on our platform.",
      to: "/legal/code-of-conduct",
    },
    {
      title: "Acceptable Use Policy",
      description: "Rules about what you can and cannot do on our platform.",
      to: "/legal/acceptable-use-policy",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Legal Documents</h1>
          <p className="text-gray-600">Please review our legal documents to understand your rights and responsibilities when using our platform.</p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {legalPages.map((page, idx) => (
            <motion.div
              key={page.to}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="group"
            >
              <Link
                to={page.to}
                className="block h-full p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">{page.title}</h3>
                  <span className="px-2 py-1 text-xs rounded-full bg-purple-50 text-purple-600 border border-purple-100">Policy</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{page.description}</p>
                <div className="mt-5 flex items-center text-purple-600 font-semibold">
                  <span>Read more</span>
                  <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-12 p-6 md:p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-gray-100"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-2">Questions?</h2>
          <p className="text-gray-700">
            If you have any questions about our legal policies, please contact us using {" "}
            <Link to={"/contact"} className="text-purple-600 font-semibold hover:underline">the contact page</Link>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
