import { motion } from "framer-motion";

export default function ThreadOnClick() {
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
          y: 120,
        }}
      >
        <img src="./threads.png" alt="threads" className="w-12 py-3" />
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
        className="fontScopeOne text-customWhite text-center text-xl px-3"
      >
        Dans le cadre d’apprentissage de{" "}
        <span className="text-customRed">React.js</span>, nous avons réalisé un
        site reprenant les principes de{" "}
        <span className="text-customRed">Threads.</span> <br /> <br /> Projet
        validé et accessible via{" "}
        <a
          href="https://threads-one-sage.vercel.app/login"
          className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
          target="_blank"
        >
          ce lien
        </a>
      </motion.p>
    </div>
  );
}
