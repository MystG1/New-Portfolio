import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";

export default function WaveBackground() {
  const isMobile = useMediaQuery({ query: `(max-width: 839px)` });
  return (
    <div className="waveBackground h-96 mt-16">
      <motion.div
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 2,
        }}
        initial={{
          opacity: 0,
          y: -20,
        }}
      >
        <p
          className={`fontRoboto text-customWhite ${
            isMobile ? "text-3xl" : "text-5xl"
          } text-center pt-12 drop-shadow-black`}
        >
          Votre présence en ligne mérite <br />{" "}
          <span className="text-black">d’être exceptionnelle.</span>
        </p>
        <p
          className={`fontRoboto text-customWhite  text-center ${
            isMobile ? "text-xl pt-5" : "text-2xl pt-12"
          } drop-shadow-black`}
        >
          <span className="fontRobotoLight">Découvrez comment mes </span>
          compétences <span className="fontRobotoLight">
            en
          </span> développement <br /> web{" "}
          <span className="fontRobotoLight">
            peuvent vous aider à atteindre cet
          </span>{" "}
          objectif.
        </p>
        <div className="mt-8">
          <div className="wave">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path
                d="M0,30 C150,70 350,0 600,30 C850,60 1050,20 1200,30 V150 H0 V30 Z"
                fill="#EDEDED"
              ></path>
            </svg>
          </div>

          <div className="wave">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path
                d="M0,30 C150,70 350,0 600,30 C850,60 1050,20 1200,30 V150 H0 V30 Z"
                fill="#EDEDED"
              ></path>
            </svg>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
