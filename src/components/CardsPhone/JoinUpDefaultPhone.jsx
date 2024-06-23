import { motion } from "framer-motion";

export default function JoinUpDefaultPhone() {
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
        y: -80,
      }}
      className="flex flex-col items-center"
    >
      <img src="./hole.png" alt="hole" className="w-16" />
    </motion.div>
  );
}
