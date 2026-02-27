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
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center pt-24 px-6 relative overflow-hidden bg-grain font-inter">
      {/* Abstract Background Elements */}
      <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-pink-200/30 blur-[80px] pointer-events-none mix-blend-multiply" />
      <div className="absolute top-[30%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-indigo-200/30 blur-[80px] pointer-events-none mix-blend-multiply" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-5xl relative z-10"
      >
        {/* Welcome Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pink-100 text-pink-600 text-2xl mb-6 shadow-sm">
            <FiSun
              className="animate-spin-slow"
              style={{ animationDuration: "10s" }}
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-outfit font-extrabold text-slate-800 tracking-tight mb-4">
            Welcome back,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              {user?.name || "Beautiful"}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Ready to log today's check-in and unlock your personalized endocrine
            insights?
          </p>
        </motion.div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div variants={itemVariants}>
            <Link to="/analyze" className="block h-full group">
              <div className="glass h-full p-10 rounded-[2rem] border-2 border-transparent hover:border-pink-300 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/10 cursor-pointer relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-pink-500/5 rounded-full blur-2xl group-hover:bg-pink-500/20 transition-colors" />
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-400 text-white flex items-center justify-center text-2xl mb-6 shadow-lg shadow-pink-500/30 group-hover:scale-110 transition-transform">
                  <FiEdit3 />
                </div>
                <h2 className="text-3xl font-outfit font-bold text-slate-800 mb-4">
                  Log Daily Data
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Record your sleep duration, moods, and symptoms to receive
                  instant precision AI-powered feedback customized for your
                  body.
                </p>
              </div>
            </Link>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Link to="/weekly" className="block h-full group">
              <div className="glass h-full p-10 rounded-[2rem] border-2 border-transparent hover:border-indigo-300 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 cursor-pointer relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors" />
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center text-2xl mb-6 shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform">
                  <FiPieChart />
                </div>
                <h2 className="text-3xl font-outfit font-bold text-slate-800 mb-4">
                  Weekly Analytics
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Review your macro trends, analyze historical checkpoints, and
                  generate your comprehensive 7-day health rollup.
                </p>
              </div>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
