import { motion } from "framer-motion";

const FeedbackCard = ({ mood = "Happy 😊", feedback = "You're doing amazing! Keep maintaining your hydration and balanced meals. Your consistency is your strength 💪✨" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto mt-10 p-8 rounded-3xl backdrop-blur-lg bg-white/60 shadow-2xl border border-pink-200"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-pink-600">
          🤖 AI Wellness Feedback
        </h2>
        <span className="text-sm bg-pink-100 text-pink-600 px-3 py-1 rounded-full">
          {mood}
        </span>
      </div>

      {/* Divider */}
      <div className="h-1 w-16 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mb-6"></div>

      {/* Feedback Text */}
      <p className="text-gray-700 text-lg leading-relaxed">
        {feedback}
      </p>

      {/* Footer */}
      <div className="mt-6 text-sm text-gray-500 italic">
        💖 Stay consistent. Small habits create big results.
      </div>
    </motion.div>
  );
};

export default FeedbackCard;