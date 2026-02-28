import { useContext, useState } from "react";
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

  const handleAvatarSelect = async (emoji) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/update-profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, avatar: emoji }),
      });
      if (res.ok) updateUser({ ...user, avatar: emoji });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className={`min-h-screen pt-28 px-6 pb-20 relative overflow-hidden transition-all duration-500 
      ${
        theme === "dark"
          ? "bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]"
          : "bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50"
      }`}
    >
      {/* Floating Pinterest Glow */}
      <div className="absolute top-0 left-[-10%] w-[35vw] h-[35vw] bg-pink-400/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 right-[-10%] w-[40vw] h-[40vw] bg-purple-400/20 rounded-full blur-[140px]"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-10">

          {/* LEFT SIDEBAR */}
          <div className="w-full md:w-1/3 space-y-6">

            {/* Profile Card */}
            <div
              className={`rounded-[2.5rem] p-8 text-center shadow-2xl backdrop-blur-2xl border transition
              ${
                theme === "dark"
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-white/70 border-white/60 text-slate-800"
              }`}
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 mx-auto mb-4 flex items-center justify-center shadow-lg text-white text-3xl font-bold">
                {user?.avatar ? (
                  <span className="text-5xl">{user.avatar}</span>
                ) : (
                  user?.name?.charAt(0).toUpperCase() || "W"
                )}
              </div>

              <h2 className="text-2xl font-bold">
                {user?.name || "Wellness User"}
              </h2>
              <p className={`${theme === "dark" ? "text-gray-300" : "text-slate-500"} mt-1`}>
                {user?.email || "user@example.com"}
              </p>
            </div>

            {/* Menu */}
            <div
              className={`rounded-[2rem] p-4 shadow-xl backdrop-blur-xl border flex flex-col gap-3 transition
              ${
                theme === "dark"
                  ? "bg-white/10 border-white/20"
                  : "bg-white/60 border-white/60"
              }`}
            >
              <button
                onClick={() => setActiveTab("overview")}
                className={`px-6 py-4 rounded-xl font-semibold transition-all ${
                  activeTab === "overview"
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md"
                    : theme === "dark"
                    ? "text-gray-200 hover:bg-white/10"
                    : "text-slate-600 hover:bg-pink-50"
                }`}
              >
                <FiUser className="inline mr-2" /> Account Overview
              </button>

              <button
                onClick={() => setActiveTab("settings")}
                className={`px-6 py-4 rounded-xl font-semibold transition-all ${
                  activeTab === "settings"
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md"
                    : theme === "dark"
                    ? "text-gray-200 hover:bg-white/10"
                    : "text-slate-600 hover:bg-pink-50"
                }`}
              >
                <FiSettings className="inline mr-2" /> App Preferences
              </button>

              <button className="px-6 py-4 rounded-xl font-semibold text-red-500 hover:bg-red-50 transition">
                <FiLogOut className="inline mr-2" /> Log Out
              </button>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full md:w-2/3">
            <div
              className={`rounded-[2.5rem] p-10 shadow-2xl backdrop-blur-2xl border transition min-h-[500px]
              ${
                theme === "dark"
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-white/70 border-white/60 text-slate-800"
              }`}
            >
              {activeTab === "overview" && (
                <>
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-8">
                    Personal Details
                  </h3>

                  <div className="space-y-6">

                    {/* Name */}
                    <div>
                      <label className="text-sm font-semibold opacity-70">
                        Full Name
                      </label>
                      <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl mt-2 ${
                        theme === "dark"
                          ? "bg-white/10"
                          : "bg-pink-50"
                      }`}>
                        <FiUser className="text-pink-400" />
                        <input
                          type="text"
                          defaultValue={user?.name || ""}
                          className="bg-transparent outline-none w-full"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-sm font-semibold opacity-70">
                        Email Address
                      </label>
                      <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl mt-2 ${
                        theme === "dark"
                          ? "bg-white/10"
                          : "bg-purple-50"
                      }`}>
                        <FiMail className="text-purple-400" />
                        <input
                          type="email"
                          defaultValue={user?.email || ""}
                          className="bg-transparent outline-none w-full"
                        />
                      </div>
                    </div>

                    {/* DOB */}
                    <div>
                      <label className="text-sm font-semibold opacity-70">
                        Date of Birth
                      </label>
                      <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl mt-2 max-w-sm ${
                        theme === "dark"
                          ? "bg-white/10"
                          : "bg-rose-50"
                      }`}>
                        <FiCalendar className="text-rose-400" />
                        <input
                          type="date"
                          className="bg-transparent outline-none w-full"
                        />
                      </div>
                    </div>

                    {/* Avatar Selection (UNCHANGED STYLE) */}
                    <div className="pt-6 border-t border-pink-100/30">
                      <label className="text-sm font-semibold opacity-70">
                        Select Your Avatar
                      </label>
                      <div className="flex flex-wrap gap-3 mt-4">
                        {AVATARS.map((emoji) => (
                          <button
                            key={emoji}
                            onClick={() => handleAvatarSelect(emoji)}
                            className={`w-12 h-12 rounded-full text-2xl flex items-center justify-center transition-all ${
                              user?.avatar === emoji
                                ? "bg-pink-100 border-2 border-pink-500 scale-110"
                                : "bg-white border border-pink-100 hover:scale-105"
                            }`}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-8">
                      <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition-all duration-300">
                        Save Changes ✨
                      </button>
                    </div>

                  </div>
                </>
              )}

              {activeTab === "settings" && (
                <>
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-8">
                    App Preferences
                  </h3>

                  <div className="flex items-center justify-between p-6 bg-pink-50/20 rounded-2xl">
                    <div>
                      <h4 className="font-bold">Dark Mode</h4>
                      <p className="text-sm opacity-70">
                        Switch between light & dark aesthetic.
                      </p>
                    </div>

                    <div
                      onClick={toggleTheme}
                      className={`w-12 h-6 rounded-full relative cursor-pointer ${
                        theme === "dark" ? "bg-pink-500" : "bg-gray-300"
                      }`}
                    >
                      <motion.div
                        layout
                        animate={{ x: theme === "dark" ? 24 : 2 }}
                        className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-md"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;