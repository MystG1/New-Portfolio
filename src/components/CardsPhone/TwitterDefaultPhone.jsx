import { motion } from "framer-motion";

export default function TwitterDefaultPhone() {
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
        y: -60,
      }}
      className="flex flex-col items-center"
    >
      <img src="/twitter.png" alt="twitter" className="w-14" />
    </motion.div>
  );
}
