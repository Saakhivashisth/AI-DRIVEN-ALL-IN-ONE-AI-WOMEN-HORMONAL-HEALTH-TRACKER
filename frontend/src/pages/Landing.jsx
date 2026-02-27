import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FiActivity, FiMoon, FiShield, FiTrendingUp } from "react-icons/fi";
import { BsStars } from "react-icons/bs";

const Landing = () => {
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
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden relative font-inter bg-grain">
      {/* Background Abstract Shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-pink-300/20 blur-3xl pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-300/20 blur-3xl pointer-events-none mix-blend-multiply" />
      <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-teal-200/20 blur-3xl pointer-events-none mix-blend-multiply" />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 flex flex-col min-h-screen">
        {/* Navigation placeholder space */}
        <div className="h-24"></div>

        {/* Hero Section */}
        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 py-12">
          {/* Left Hero Text */}
          <motion.div
            className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pink text-pink-600 font-bold text-sm mb-6"
            >
              <BsStars className="animate-pulse" />
              <span>AI-Powered Women's Health</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl lg:text-7xl font-outfit font-extrabold text-slate-800 leading-tight mb-6"
            >
              Track Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                Wellness.
              </span>
              <br />
              Master Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">
                Hormones.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed"
            >
              Log your daily habits, mood, and sleep. Receive precision AI
              insights tailored specifically for conditions like PCOS, Thyroid
              issues, and general cycle alignment.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Link
                to={user ? "/analyze" : "/signup"}
                className="w-full sm:w-auto"
              >
                <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-lg shadow-lg hover:shadow-pink-500/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group">
                  Start Tracking Free
                  <BsStars className="group-hover:rotate-12 transition-transform" />
                </button>
              </Link>
              {!user && (
                <Link to="/login" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto px-8 py-4 rounded-full glass text-slate-700 font-bold text-lg hover:bg-white/90 transition-all duration-300">
                    Log In
                  </button>
                </Link>
              )}
            </motion.div>
          </motion.div>

          {/* Right Hero Visual (Glass Cards) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, type: "spring" }}
            className="flex-1 w-full max-w-lg relative"
          >
            {/* Primary Glass Card */}
            <div className="glass rounded-[2.5rem] p-8 relative z-20 shadow-2xl border border-white/60">
              <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
                <h3 className="font-outfit font-bold text-xl text-slate-800 flex items-center gap-2">
                  <FiActivity className="text-teal-500" /> Daily Snapshot
                </h3>
                <span className="text-xs font-bold bg-pink-100 text-pink-600 px-3 py-1 rounded-full">
                  Today
                </span>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center text-xl">
                    <FiMoon />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-slate-700">
                        Sleep Quality
                      </span>
                      <span className="font-bold text-indigo-600">8.5h</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-indigo-500 h-2 rounded-full w-[85%]"></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-xl">
                    <FiTrendingUp />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-slate-700">
                        Metabolic Score
                      </span>
                      <span className="font-bold text-emerald-600">92/100</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full w-[92%]"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-2xl border border-pink-100/50">
                <p className="text-sm text-slate-600 font-medium leading-relaxed">
                  <strong className="text-pink-600">AI Insight:</strong> Your
                  sleep timing perfectly aligned with your circadian rhythm
                  today. Maintain this to naturally lower morning cortisol.
                </p>
              </div>
            </div>

            {/* Floating Decorative Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-xl z-30 flex items-center gap-3 border border-white/80"
            >
              <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 text-xl">
                ✨
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Analysis
                </p>
                <p className="font-bold text-slate-800">Generated</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-8 -left-8 glass rounded-2xl p-4 shadow-xl z-30 flex items-center gap-3 border border-white/80"
            >
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 text-xl">
                <FiShield />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Privacy
                </p>
                <p className="font-bold text-slate-800">100% Secure</p>
              </div>
            </motion.div>
          </motion.div>
        </main>
      </div>
      {/* Features Section */}
      <section className="relative z-10 py-24 px-6 lg:px-12 bg-white/50 backdrop-blur-3xl border-t border-white/60">
        <div className="container mx-auto">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-4xl font-outfit font-extrabold text-slate-800 mb-4">
              Why Choose Our Platform? 🌸
            </h2>
            <p className="text-slate-600 text-lg">
              We focus absolutely on female physiology, integrating daily habits
              with menstrual cycle awareness and expert AI processing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureCard
              icon={<BsStars className="text-pink-500" />}
              title="Smart AI Analysis"
              description="Get daily personalized insights based on your mood, sleep, and lifestyle data cross-referenced with your specific health conditions."
              delay={0.1}
            />

            <FeatureCard
              icon={<FiActivity className="text-teal-500" />}
              title="Weekly Rollups"
              description="Beautiful visual scorecard modals that help you instantly understand macro patterns and track your week-over-week improvement."
              delay={0.2}
            />

            <FeatureCard
              icon={<FiTrendingUp className="text-purple-500" />}
              title="Predictive Health"
              description="Stay consistent and build strong intuitive habits by understanding what your body will need tomorrow, today."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Very Simple Footer */}
      <footer className="relative z-10 glass-dark text-slate-300 py-10 text-center">
        <p className="font-outfit text-sm">
          © {new Date().getFullYear()} AI Women Wellness Tracker. Cultivating
          Health Safely.
        </p>
      </footer>
    </div>
  );
};

// Simplified inline Feature Card component for Landing
const FeatureCard = ({ icon, title, description, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="glass rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 border border-white/60 shadow-xl group"
    >
      <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="text-xl font-bold font-outfit text-slate-800 mb-3">
        {title}
      </h4>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default Landing;
