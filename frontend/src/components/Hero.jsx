import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-r from-pink-100 via-purple-100 to-pink-200 flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
            Empower Your <span className="text-pink-500">Health</span> with AI 💖
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Track your daily wellness, analyze patterns, and get AI-powered
            insights designed specially for women. Stay consistent, stay strong,
            stay confident.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/analyze"
              className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full shadow-lg transition duration-300"
            >
              Start Analysis ✨
            </Link>

            <Link
              to="/weekly"
              className="bg-white text-pink-500 border border-pink-500 px-6 py-3 rounded-full hover:bg-pink-50 transition duration-300"
            >
              View Weekly 📊
            </Link>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src="https://img.freepik.com/free-vector/woman-tracking-health-app_23-2148908947.jpg"
            alt="Women Health AI"
            className="w-full max-w-md drop-shadow-2xl rounded-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;