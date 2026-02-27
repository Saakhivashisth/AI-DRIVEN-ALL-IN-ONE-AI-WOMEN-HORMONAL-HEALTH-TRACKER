import { useState, useContext } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import AnalysisModal from "../components/AnalysisModal";

const Analyze = () => {
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    userId: user?.id || "",
    conditionLens: user?.conditionLens || "General Wellness", // Default from user
    morning: "",
    breakfast: "",
    lunch: "",
    snacks: "",
    dinner: "",
    workout: "",
    steps: "",
    mood: "",
    sleepHours: "",
    notes: "",
  });

  const [analysis, setAnalysis] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAnalysis("");
    setError(null);

    try {
      // Ensure formData has userId updated if user ctx loaded late
      const payload = { ...formData, userId: user?.id };

      const response = await fetch("http://localhost:5000/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze day.");
      }

      setAnalysis(data.analysis);
      setIsModalOpen(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-28 px-6 pb-24 flex flex-col items-center transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl mb-8 text-center"
      >
        <h1 className="text-4xl font-outfit font-extrabold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-3">
          Daily Check-In & Analysis 🌸
        </h1>
        <p className="text-slate-600 dark:text-slate-400 font-medium text-lg">
          Provide details about your day for specialized hormonal & wellness
          feedback.
        </p>
      </motion.div>

      {/* Form Container */}
      <motion.form
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        onSubmit={handleSubmit}
        className="glass dark:bg-slate-900/50 shadow-xl rounded-[2.5rem] p-8 md:p-10 w-full max-w-3xl space-y-8 border border-white/60 dark:border-slate-700/50 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500"></div>
        {/* Health Focus Dropdown */}
        <div>
          <label className="block text-slate-700 dark:text-slate-300 font-bold mb-2">
            My Current Focus / Condition:
          </label>
          <select
            name="conditionLens"
            value={formData.conditionLens}
            onChange={handleChange}
            className="w-full px-5 py-4 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm text-slate-700 dark:text-slate-200"
          >
            <option value="General Wellness">General Wellness</option>
            <option value="PCOS">PCOS</option>
            <option value="Ovarian Cyst">Ovarian Cyst</option>
            <option value="Thyroid">Thyroid</option>
            <option value="Irregular Cycle">Irregular Cycle</option>
          </select>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Meals Section */}
          <div className="space-y-5">
            <h3 className="font-bold text-purple-600 dark:text-purple-400 border-b border-slate-100 dark:border-slate-800 pb-2">
              🥗 Meals & Nutrition
            </h3>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Morning Routine (e.g. warm water, almonds)
              </label>
              <textarea
                name="morning"
                onChange={handleChange}
                value={formData.morning}
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm placeholder-slate-400 text-slate-700 dark:text-slate-200 custom-scrollbar"
                rows="2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Breakfast
              </label>
              <textarea
                name="breakfast"
                onChange={handleChange}
                value={formData.breakfast}
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm placeholder-slate-400 text-slate-700 dark:text-slate-200 custom-scrollbar"
                rows="2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Lunch
              </label>
              <textarea
                name="lunch"
                onChange={handleChange}
                value={formData.lunch}
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm placeholder-slate-400 text-slate-700 dark:text-slate-200 custom-scrollbar"
                rows="2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Evening Snacks
              </label>
              <textarea
                name="snacks"
                onChange={handleChange}
                value={formData.snacks}
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm placeholder-slate-400 text-slate-700 dark:text-slate-200 custom-scrollbar"
                rows="2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Dinner
              </label>
              <textarea
                name="dinner"
                onChange={handleChange}
                value={formData.dinner}
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm placeholder-slate-400 text-slate-700 dark:text-slate-200 custom-scrollbar"
                rows="2"
              />
            </div>
          </div>

          {/* Lifestyle Section */}
          <div className="space-y-5">
            <h3 className="font-bold text-pink-600 dark:text-pink-400 border-b border-slate-100 dark:border-slate-800 pb-2">
              🏃‍♀️ Activity & Lifestyle
            </h3>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Workout / Movement
              </label>
              <input
                type="text"
                name="workout"
                onChange={handleChange}
                value={formData.workout}
                placeholder="e.g. 30 min yoga"
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm placeholder-slate-400 text-slate-700 dark:text-slate-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Steps Today
              </label>
              <input
                type="number"
                name="steps"
                onChange={handleChange}
                value={formData.steps}
                placeholder="e.g. 8000"
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm placeholder-slate-400 text-slate-700 dark:text-slate-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Sleep (Hours last night)
              </label>
              <input
                type="number"
                step="0.5"
                name="sleepHours"
                onChange={handleChange}
                value={formData.sleepHours}
                placeholder="e.g. 7.5"
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm placeholder-slate-400 text-slate-700 dark:text-slate-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Overall Mood
              </label>
              <select
                name="mood"
                onChange={handleChange}
                value={formData.mood}
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm text-slate-700 dark:text-slate-200"
              >
                <option value="">Select Mood...</option>
                <option value="Happy / Energetic">Happy / Energetic</option>
                <option value="Stable / Calm">Stable / Calm</option>
                <option value="Stressed / Anxious">Stressed / Anxious</option>
                <option value="Tired / Fatigued">Tired / Fatigued</option>
                <option value="Sad / Low">Sad / Low</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">
                Extra Notes (Cravings, symptoms, etc.)
              </label>
              <textarea
                name="notes"
                onChange={handleChange}
                value={formData.notes}
                className="w-full px-5 py-3 bg-white/60 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all shadow-sm placeholder-slate-400 text-slate-700 dark:text-slate-200 custom-scrollbar"
                rows="3"
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className={
            "w-full py-4 rounded-xl text-white font-bold text-lg transition " +
            (loading
              ? "bg-pink-300"
              : "bg-gradient-to-r from-pink-500 to-purple-500 hover:shadow-lg hover:scale-[1.02]")
          }
        >
          {loading ? "Generating AI Insights..." : "Analyze My Day ✨"}
        </button>
      </motion.form>

      {/* AI Structured Modal Result */}
      <AnalysisModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={analysis}
      />
    </div>
  );
};

export default Analyze;
