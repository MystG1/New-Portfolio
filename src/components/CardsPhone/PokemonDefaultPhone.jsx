import { motion } from "framer-motion";

export default function PokemonDefaultPhone() {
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
        y: -70,
      }}
      className="flex flex-col items-center"
    >
      <img src="./pokedex.png" alt="pokedex" className="w-28" />
    </motion.div>
  );
}
