import { motion } from "framer-motion";

export default function ThreadDefaultPhone() {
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
        y: -90,
      }}
      className="flex flex-col items-center"
    >
      <img src="./threads.png" alt="threads" className="w-12" />
    </motion.div>
  );
}
