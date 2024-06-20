import { motion } from "framer-motion";

export default function ThreadDefault() {
  return (
    <motion.div
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      initial={{
        y: -120,
      }}
    >
      <img src="./threads.png" alt="threads" className="w-12 py-3" />
    </motion.div>
  );
}
