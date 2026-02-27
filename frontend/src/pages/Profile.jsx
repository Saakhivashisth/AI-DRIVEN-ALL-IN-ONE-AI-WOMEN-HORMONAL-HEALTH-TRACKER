import { useContext, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import {
  FiUser,
  FiMail,
  FiCalendar,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

const AVATARS = ["👩", "👱‍♀️", "👩‍🦰", "👩‍🦱", "👩‍🦳", "🧜‍♀️", "🧚‍♀️", "🦸‍♀️", "🧝‍♀️", "🌸"];

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [activeTab, setActiveTab] = useState("overview");
  const [streak, setStreak] = useState(0);
  const [missedDay, setMissedDay] = useState(false);

  useEffect(() => {
    const fetchStreak = async () => {
      if (!user) return;
      try {
        const response = await fetch(
          `http://localhost:5000/api/analyze/history/${user.id}`,
        );
        if (response.ok) {
          const logs = await response.json();
          if (logs.length === 0) return;

          const uniqueDates = [
            ...new Set(
              logs.map(
                (log) => new Date(log.createdAt).toISOString().split("T")[0],
              ),
            ),
          ];

          const today = new Date();
          const todayStr = today.toISOString().split("T")[0];

          const yesterday = new Date(today);
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split("T")[0];

          let currentStreak = 0;
          let checkDate = new Date(today);

          if (uniqueDates[0] === todayStr || uniqueDates[0] === yesterdayStr) {
            if (uniqueDates[0] === yesterdayStr) {
              checkDate = new Date(yesterday);
            }
            for (let i = 0; i < uniqueDates.length; i++) {
              const checkDateStr = checkDate.toISOString().split("T")[0];
              if (uniqueDates.includes(checkDateStr)) {
                currentStreak++;
                checkDate.setDate(checkDate.getDate() - 1);
              } else {
                break;
              }
            }
            setStreak(currentStreak);
          } else {
            setMissedDay(true);
            setStreak(0);
          }
        }
      } catch (err) {
        console.error("Streak calculation error", err);
      }
    };
    fetchStreak();
  }, [user]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const handleAvatarSelect = async (emoji) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/update-profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, avatar: emoji }),
      });
      if (res.ok) {
        updateUser({ ...user, avatar: emoji });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-28 px-6 pb-20 relative overflow-hidden bg-grain font-inter transition-colors duration-300">
      {/* Background Orbs */}
      <div className="absolute top-0 right-[20%] w-[30vw] h-[30vw] rounded-full bg-pink-300/20 blur-[100px] pointer-events-none mix-blend-multiply" />
      <div className="absolute top-[40%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-300/20 blur-[120px] pointer-events-none mix-blend-multiply" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-5xl mx-auto relative z-10"
      >
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Sidebar Menu */}
          <motion.div
            variants={itemVariants}
            className="w-full md:w-1/3 space-y-4"
          >
            <div className="glass rounded-[2rem] p-8 text-center border-white/60 dark:border-slate-700/50 dark:bg-slate-900/50">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 mx-auto mb-4 flex items-center justify-center shadow-lg shadow-pink-500/30 text-white text-3xl font-outfit font-bold overflow-hidden">
                {user?.avatar ? (
                  <span className="text-5xl leading-none">{user.avatar}</span>
                ) : (
                  user?.name?.charAt(0).toUpperCase() || "W"
                )}
              </div>
              <h2 className="text-2xl font-outfit font-bold text-slate-800 dark:text-slate-100">
                {user?.name || "Wellness User"}
              </h2>
              <p className="text-slate-500 mb-6">
                {user?.email || "user@example.com"}
              </p>

              <div className="inline-flex flex-col items-center gap-1">
                <div className="inline-flex items-center gap-2 bg-pink-50 dark:bg-pink-900/40 text-pink-600 dark:text-pink-400 px-4 py-2 rounded-full font-bold text-sm">
                  🔥 {streak} Day Streak
                </div>
                {missedDay && (
                  <span className="text-xs text-orange-500 font-semibold bg-orange-50 dark:bg-orange-900/30 px-3 py-1 rounded-full mt-2">
                    You missed a day, start from 0!
                  </span>
                )}
              </div>
            </div>

            <div className="glass rounded-[2rem] p-4 flex flex-col gap-2 border-white/60">
              <button
                onClick={() => setActiveTab("overview")}
                className={`flex items-center gap-3 px-6 py-4 rounded-xl transition-all font-semibold ${activeTab === "overview" ? "bg-white text-pink-600 shadow-sm" : "text-slate-600 hover:bg-white/50"}`}
              >
                <FiUser /> Account Overview
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`flex items-center gap-3 px-6 py-4 rounded-xl transition-all font-semibold ${activeTab === "settings" ? "bg-white text-pink-600 shadow-sm" : "text-slate-600 hover:bg-white/50"}`}
              >
                <FiSettings /> App Preferences
              </button>
              <button className="flex items-center gap-3 px-6 py-4 rounded-xl transition-all font-semibold text-red-500 hover:bg-red-50 mt-4 border border-transparent hover:border-red-100">
                <FiLogOut /> Log Out
              </button>
            </div>
          </motion.div>

          {/* Right Content Area */}
          <motion.div variants={itemVariants} className="w-full md:w-2/3">
            <div className="glass rounded-[2.5rem] p-8 md:p-10 border-white/60 min-h-[500px]">
              {activeTab === "overview" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  <h3 className="text-3xl font-outfit font-bold text-slate-800 mb-6">
                    Personal Details
                  </h3>

                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-500">
                          Full Name
                        </label>
                        <div className="flex items-center gap-3 bg-white/60 px-5 py-4 rounded-2xl border border-slate-100 placeholder-slate-400 focus-within:border-pink-300 transition-colors">
                          <FiUser className="text-slate-400" />
                          <input
                            type="text"
                            defaultValue={user?.name || ""}
                            className="bg-transparent outline-none w-full font-medium text-slate-700"
                            placeholder="Your Name"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-500">
                          Email Address
                        </label>
                        <div className="flex items-center gap-3 bg-white/60 px-5 py-4 rounded-2xl border border-slate-100 placeholder-slate-400 focus-within:border-pink-300 transition-colors">
                          <FiMail className="text-slate-400" />
                          <input
                            type="email"
                            defaultValue={user?.email || ""}
                            className="bg-transparent outline-none w-full font-medium text-slate-700"
                            placeholder="you@example.com"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-500">
                        Date of Birth
                      </label>
                      <div className="flex items-center gap-3 bg-white/60 px-5 py-4 rounded-2xl border border-slate-100 focus-within:border-pink-300 transition-colors max-w-sm">
                        <FiCalendar className="text-slate-400" />
                        <input
                          type="date"
                          className="bg-transparent outline-none w-full font-medium text-slate-700"
                        />
                      </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <label className="text-sm font-bold text-slate-500 dark:text-slate-400">
                        Select Your Avatar
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {AVATARS.map((emoji) => (
                          <button
                            key={emoji}
                            onClick={() => handleAvatarSelect(emoji)}
                            className={`w-12 h-12 rounded-full text-2xl flex items-center justify-center transition-all ${user?.avatar === emoji ? "bg-pink-100 dark:bg-pink-900/50 border-2 border-pink-500 scale-110" : "bg-white/60 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:scale-105"}`}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6">
                      <button className="bg-slate-800 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-slate-500/30 hover:-translate-y-1 transition-all duration-300">
                        Save Changes
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "settings" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  <h3 className="text-3xl font-outfit font-bold text-slate-800 mb-6">
                    App Preferences
                  </h3>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-5 bg-white/60 rounded-2xl border border-slate-100">
                      <div>
                        <h4 className="font-bold text-slate-800">
                          Daily Reminders
                        </h4>
                        <p className="text-sm text-slate-500">
                          Receive a push notification to log your daily
                          check-in.
                        </p>
                      </div>
                      <div className="w-12 h-6 bg-pink-500 rounded-full relative cursor-pointer">
                        <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-5 bg-white/60 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-100">
                          Dark Mode
                        </h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Toggle application dark mode appearance.
                        </p>
                      </div>
                      <div
                        onClick={toggleTheme}
                        className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${theme === "dark" ? "bg-pink-500" : "bg-slate-200"}`}
                      >
                        <motion.div
                          layout
                          initial={false}
                          animate={{ x: theme === "dark" ? 24 : 2 }}
                          className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm"
                        ></motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
