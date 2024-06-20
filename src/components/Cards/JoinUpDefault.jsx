import { motion } from "framer-motion";

export default function JoinUpDefault() {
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
      className="flex flex-col items-center"
    >
      <img src="./hole.png" alt="hole" className="w-20 pt-3" />
    </motion.div>
  );
}
