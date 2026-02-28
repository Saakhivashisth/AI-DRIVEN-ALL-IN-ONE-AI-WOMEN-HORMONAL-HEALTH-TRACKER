import { useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import { FiEdit3, FiPieChart, FiSun } from "react-icons/fi";

const Home = () => {
  const { user } = useContext(AuthContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-100 flex flex-col items-center pt-24 px-6 relative overflow-hidden">

      {/* Soft Glow Background */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-pink-300 rounded-full blur-3xl opacity-30 mix-blend-multiply" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-300 rounded-full blur-3xl opacity-30 mix-blend-multiply" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-6xl relative z-10"
      >

        {/* Welcome Section */}
        <motion.div variants={itemVariants} className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/70 backdrop-blur-lg text-pink-600 text-2xl mb-6 shadow-lg">
            <FiSun className="animate-spin" style={{ animationDuration: "12s" }} />
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 mb-4">
            Welcome back,{" "}
            <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              {user?.name || "Beautiful"}
            </span>
          </h1>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Your personalized wellness dashboard is ready ✨
          </p>
        </motion.div>

        {/* Pinterest Style Cards */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Card 1 */}
          <motion.div variants={itemVariants}>
            <Link to="/analyze" className="block group">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl hover:shadow-pink-500/20 transition-all duration-500">

                {/* Image */}
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGVhbHRoJTIwYW5kJTIwd2VsbG5lc3N8ZW58MHx8MHx8fDA%3D"
                  alt="Wellness journal"
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Glass Overlay */}
                <div className="absolute inset-0 bg-white/30 backdrop-blur-l flex flex-col justify-end p-10">

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-400 text-white flex items-center justify-center text-2xl mb-6 shadow-lg shadow-pink-500/30">
                    <FiEdit3 />
                  </div>

                  <h2 className="text-3xl font-bold text-slate-800 mb-3">
                    Log Daily Data
                  </h2>

                  <p className="text-slate-700 text-lg">
                    Track mood, sleep & symptoms with beautiful precision.
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={itemVariants}>
            <Link to="/weekly" className="block group">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500">

                {/* Image */}
                <img
                  src="https://plus.unsplash.com/premium_photo-1663840135701-da69afd32423?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvbWVucyUyMGhlYWx0aHxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Analytics dashboard"
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Glass Overlay */}
                <div className="absolute inset-0 bg-white/30 backdrop-blur-l flex flex-col justify-end p-10">

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center text-2xl mb-6 shadow-lg shadow-indigo-500/30">
                    <FiPieChart />
                  </div>

                  <h2 className="text-3xl font-bold text-slate-800 mb-3">
                    Weekly Analytics
                  </h2>

                  <p className="text-slate-700 text-lg">
                    Visualize patterns and unlock deeper insights.
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};

export default Home;