import { motion } from "framer-motion";

export default function PenduDefaultPhone() {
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
        y: -40,
      }}
      className="flex flex-col items-center"
    >
      <img src="./pendu1.png" alt="pendu" className="w-20" />
    </motion.div>
  );
}
