import { motion } from "framer-motion";

export default function TwitterOnClickPhone() {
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
          y: 60,
        }}
      >
        <img src="/twitter.png" alt="twitter" className="w-14" />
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
        Comme premier réseau social, nous devions développer un site identique
        au maximum à celui de <span className="text-customRed">Twitter.</span>{" "}
        <br /> <br /> Projet validé et accessible via <br />
        <a
          href="https://twitter-2b0e9.web.app/"
          className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
          target="_blank"
        >
          ce lien
        </a>
      </motion.p>
    </div>
  );
}
