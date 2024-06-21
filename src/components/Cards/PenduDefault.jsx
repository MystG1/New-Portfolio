import { motion } from "framer-motion";

export default function PenduDefault() {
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
        y: -83,
      }}
      className="flex flex-col items-center"
    >
      <img src="./pendu1.png" alt="pendu" />
    </motion.div>
  );
}
