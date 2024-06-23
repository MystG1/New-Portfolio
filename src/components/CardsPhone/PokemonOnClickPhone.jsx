import { motion } from "framer-motion";

export default function PokemonOnClickPhone() {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
        }}
        initial={{
          y: 70,
        }}
      >
        <img src="./pokedex.png" alt="pokedex" className="w-28" />
      </motion.div>
      <motion.p
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 0.3,
        }}
        initial={{
          opacity: 0,
        }}
        className="fontScopeOne text-customWhite text-center text-sm px-3"
      >
        Nous avons eu pour projet de développer un{" "}
        <span className="text-customRed">pokedex</span> regroupant les pokémons
        existant et de permettre la création de son propre pokémon. <br />{" "}
        <br />
        Projet validé et accessible via <br />
        <a
          href="https://pokedex-eee56.web.app/"
          className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
          target="_blank"
        >
          ce lien
        </a>
      </motion.p>
    </div>
  );
}
