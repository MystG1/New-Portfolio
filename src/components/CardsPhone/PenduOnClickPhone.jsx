import { motion } from "framer-motion";

export default function PenduOnClickPhone() {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        animate={{
          opacity: 1,
          y: -44,
        }}
        transition={{
          duration: 0.5,
        }}
        initial={{
          y: 0,
        }}
      >
        <img
          src="./pendu2.png"
          alt="pendu"
          className="w-10 text-sm mb-[-44px]"
        />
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
        className="fontScopeOne text-customWhite text-center px-3"
      >
        <span className="text-customRed">Le pendu</span> a été mon tout premier
        jeu, mais aussi mon premier site web. Créé en 2023, il marque mes débuts
        dans le monde du développement. <br /> Projet validé et accessible via{" "}
        <a
          href="https://le-jeu-du-pendu.000webhostapp.com/"
          className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
          target="_blank"
        >
          ce lien
        </a>
      </motion.p>
      <motion.div
        animate={{
          opacity: 1,
          y: 80,
          rotateZ: 0,
        }}
        transition={{
          duration: 0.5,
        }}
        initial={{
          y: 0,
          rotateZ: -50,
        }}
        className="mt-[-86px]"
      >
        {" "}
        <img src="./pendu3.png" alt="body" className="w-20" />
      </motion.div>
    </div>
  );
}
