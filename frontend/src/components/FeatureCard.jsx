import { motion } from "framer-motion";

const FeatureCard = ({ icon, title, description }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition duration-300 border border-pink-100"
    >
      <div className="text-4xl mb-4">{icon}</div>

      <h3 className="text-xl font-semibold text-pink-600 mb-2">
        {title}
      </h3>

      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;