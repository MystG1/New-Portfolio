import { motion } from "framer-motion";

export default function PokemonDefault() {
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
      <img src="./pokedex.png" alt="pokedex" className="w-40" />
    </motion.div>
  );
}
