import { motion } from "framer-motion";

export default function JoinUpOnClick() {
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
          y: 100,
        }}
        className="flex flex-col items-center"
      >
        <img src="./hole.png" alt="hole" className="w-20 pt-3" />
      </motion.div>
      <motion.div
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
        className="flex flex-col items-center"
      >
        <p className="fontScopeOne text-customWhite text-xl text-center px-3">
          <span className="text-customRed">Join up</span> est le site que j’ai
          présenté pour mon évaluation finale. <br /> <br />
          Développé avec la technologie{" "}
          <span className="text-customRed">Next.js</span>, ce projet m’a permis
          de valider mon cursus et sera utilisé comme modèle vitrine pour les
          autres étudiants. <br /> <br /> Projet validé et accessible via{" "}
          <a
            href="https://join-up.vercel.app/"
            className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
            target="_blank"
          >
            ce lien
          </a>
        </p>
      </motion.div>
    </div>
  );
}
