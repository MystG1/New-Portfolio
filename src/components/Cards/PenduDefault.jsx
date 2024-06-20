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
        y: -120,
      }}
      className="flex flex-col items-center"
    >
      <img src="./pendu.png" alt="pendu" className="w-10" />
    </motion.div>
  );
}
