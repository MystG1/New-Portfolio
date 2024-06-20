import { motion } from "framer-motion";

export default function TwitterDefault() {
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
      <img src="/twitter.png" alt="twitter" className="w-20" />
    </motion.div>
  );
}
