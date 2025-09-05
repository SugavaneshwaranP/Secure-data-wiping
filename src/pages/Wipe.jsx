import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function Wipe() {
  const handleWipe = () => {
    toast.loading("Wiping in progress...");
    setTimeout(() => {
      toast.success("Device wiped securely!");
    }, 3000);
  };

  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Wipe Control</h1>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleWipe}
        className="px-6 py-3 bg-red-600 text-white rounded-xl shadow-lg hover:bg-red-700"
      >
        Start Wipe
      </motion.button>
    </motion.div>
  );
}
