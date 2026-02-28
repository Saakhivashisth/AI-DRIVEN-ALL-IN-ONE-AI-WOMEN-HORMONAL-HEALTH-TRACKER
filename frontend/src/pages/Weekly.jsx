import { useState, useContext, useEffect } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import AnalysisModal from "../components/AnalysisModal";

const Weekly = () => {
  const { user } = useContext(AuthContext);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rollupLoading, setRollupLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModalData, setActiveModalData] = useState(null);

  const handleOpenModal = (data) => {
    setActiveModalData(data);
    setIsModalOpen(true);
  };

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;
      try {
        const response = await fetch(
          `http://localhost:5000/api/analyze/history/${user.id}`
        );
        if (!response.ok) throw new Error("Failed to fetch history");
        const data = await response.json();
        setLogs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [user]);

  const generateWeeklyRollup = async () => {
    if (!user) return;
    setRollupLoading(true);
    try {
      const response = await fetch(
        `http://localhost:5000/api/analyze/weekly/${user.id}`,
        { method: "POST" }
      );
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Failed to generate weekly rollup");
      handleOpenModal(data.weeklySummary);
    } catch (err) {
      alert(err.message);
    } finally {
      setRollupLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen pt-28 px-6 pb-24 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 overflow-hidden">

      {/* Floating Pastel Blobs */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="absolute top-20 left-10 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-30"
      />
      <motion.div
        animate={{ y: [0, 25, 0] }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-30"
      />

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20 relative z-10"
      >
        <h1 className="text-5xl font-extrabold text-pink-500">
          Your Wellness Journal 🌷
        </h1>
        <p className="text-slate-500 mt-4 text-lg">
          Gentle tracking. Smarter insights. Balanced hormones.
        </p>
      </motion.div>

      {error && <div className="text-red-500 text-center mb-6">{error}</div>}

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">

        {/* LEFT SIDE — DAILY LOGS */}
        <div>
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-semibold text-slate-700">
              Daily Logs
            </h2>
            <span className="bg-pink-100 text-pink-600 px-4 py-1 rounded-full text-sm font-semibold">
              {logs.length} Entries
            </span>
          </div>

          {loading ? (
            <p className="text-slate-400 animate-pulse">Loading history...</p>
          ) : logs.length === 0 ? (
            <div className="bg-white/70 backdrop-blur-xl p-10 rounded-3xl shadow text-center">
              <p className="text-slate-500">
                No logs yet. Start your wellness journey 🌸
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {logs.map((log) => (
                <motion.div
                  key={log._id}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 aspect-square flex flex-col justify-between shadow-lg border border-pink-100"
                >
                  <div>
                    <div className="flex justify-between items-center mb-5">
                      <span className="font-medium text-pink-500">
                        {new Date(log.createdAt).toLocaleDateString()}
                      </span>
                      <span className="text-xs bg-purple-100 text-purple-600 px-3 py-1 rounded-full">
                        {log.conditionLens || "Wellness"}
                      </span>
                    </div>

                    <div className="space-y-3 text-slate-600">
                      <p>💤 Sleep: <span className="font-semibold">{log.sleepHours || 0} hrs</span></p>
                      <p>👣 Steps: <span className="font-semibold">{log.steps || 0}</span></p>
                      <p>💭 Mood: <span className="font-semibold">{log.mood || "-"}</span></p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (typeof log.aiAnalysis === "object") {
                        handleOpenModal(log.aiAnalysis);
                      } else {
                        alert("Detailed view unavailable for older logs.");
                      }
                    }}
                    className="mt-6 bg-pink-400 text-white py-2 rounded-xl font-semibold hover:bg-pink-500 transition shadow-md"
                  >
                    View Analysis ✨
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SIDE — IMAGE + ROLLUP */}
        <div className="flex flex-col items-center">

          {/* Softer Women Wellness Image */}
          <motion.img
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            src="https://images.unsplash.com/photo-1501959915551-4e8d30928317?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGxpZmVzdHlsZXxlbnwwfHwwfHx8MA%3D%3D"
            alt="women wellness soft"
            className="rounded-3xl shadow-xl mb-12 w-full object-cover"
          />

          {/* Weekly Rollup Card */}
          <div className="w-full bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl text-center border border-purple-100">
            <h2 className="text-2xl font-semibold text-purple-600 mb-4">
              Weekly AI Rollup 🎀
            </h2>

            <p className="text-slate-500 mb-8">
              Discover gentle patterns in your week and build better balance.
            </p>

            <button
              onClick={generateWeeklyRollup}
              disabled={rollupLoading || logs.length === 0}
              className={
                "w-full py-4 rounded-xl font-semibold transition " +
                (rollupLoading || logs.length === 0
                  ? "bg-pink-200 text-white cursor-not-allowed"
                  : "bg-purple-400 text-white hover:bg-purple-500 shadow-md")
              }
            >
              {rollupLoading
                ? "Analyzing Your Week..."
                : "Generate 7-Day Report ✨"}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Tagline */}
      <div className="mt-24 text-center text-slate-500 italic text-lg max-w-2xl mx-auto leading-relaxed relative z-10">
        “It’s not just what you eat, but how much you eat.
        Balanced portions create balanced hormones.
        Track mindfully for deeper, smarter insights.”
      </div>

      <AnalysisModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={activeModalData}
      />
    </div>
  );
};

export default Weekly;