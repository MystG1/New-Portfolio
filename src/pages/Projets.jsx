import Nav from "../components/Nav";
import { motion } from "framer-motion";

export default function Projets() {
  return (
    <div className="bg-customGrayLight">
      <div className="fixedNavbar ">
        <Nav />
      </div>
      <div className="flex pt-20 mx-10 justify-evenly">
        <div className="flex flex-col items-center gap-8">
          <motion.div
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            initial={{
              opacity: 0,
            }}
            className=" w-80 h-52 shadow-black shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] rounded-xl"
          ></motion.div>
          <motion.div
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.5,
            }}
            initial={{
              opacity: 0,
            }}
            className=" w-72 h-96 rounded-xl flex flex-col items-center bg-customGray shadow-inner shadow-black"
          >
            <img src="./pendu.png" alt="pendu" className="w-10" />
            <p className="fontScopeOne text-customWhite text-center text-xl px-3">
              <span className="text-customRed">Le pendu</span> a été mon tout
              premier jeu, mais aussi mon premier site web. Créé en 2023, il
              marque mes débuts dans le monde du développement. <br /> <br />{" "}
              Projet validé et accessible via{" "}
              <a
                href="https://le-jeu-du-pendu.000webhostapp.com/"
                className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
                target="_blank"
              >
                ce lien
              </a>
            </p>
          </motion.div>
          <motion.div
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.8,
            }}
            initial={{
              opacity: 0,
            }}
            className=" w-80 h-40 shadow-md shadow-black rounded-xl"
          ></motion.div>
        </div>
        <div className="flex flex-col gap-8 items-center">
          <motion.div
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.5,
            }}
            initial={{
              opacity: 0,
            }}
            className="w-[600px] h-[380px] rounded-xl flex flex-col items-center bg-customGray shadow-inner shadow-black"
          >
            <img src="./hole.png" alt="hole" className="w-20 pt-3" />
            <p className="text-customWhite fontKarma text-3xl pt-3">
              Join Up !
            </p>
            <p className="fontScopeOne text-customWhite text-xl text-center px-3">
              <span className="text-customRed">Join up</span> est le site que
              j’ai présenté pour mon évaluation finale. <br /> <br />
              Développé avec la technologie{" "}
              <span className="text-customRed">Next.js</span>, ce projet m’a
              permis de valider mon cursus et sera utilisé comme modèle vitrine
              pour les autres étudiants. <br /> <br /> Projet validé et
              accessible via{" "}
              <a
                href="https://join-up.vercel.app/"
                className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
                target="_blank"
              >
                ce lien
              </a>
            </p>
          </motion.div>
          <motion.div
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 2.8,
            }}
            initial={{
              opacity: 0,
            }}
            className="bg-customRedButton w-4/6 h-14 flex justify-center items-center rounded-xl border border-black"
          >
            <p className="fontGelasio text-white text-3xl text-center">
              Mes projets d'étude
            </p>
          </motion.div>
          <div className=" w-[580px] h-80 flex justify-between">
            <div className="flex flex-col items-center justify-between">
              <motion.div
                animate={{
                  opacity: 1,
                }}
                transition={{
                  duration: 1,
                  delay: 2,
                }}
                initial={{
                  opacity: 0,
                }}
                className=" w-52 h-40 shadow-md shadow-black rounded-xl mt-[-14px] "
              ></motion.div>
              <motion.div
                animate={{
                  opacity: 1,
                }}
                transition={{
                  duration: 1,
                  delay: 2,
                }}
                initial={{
                  opacity: 0,
                }}
                className=" w-52 h-40 shadow-black shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] rounded-xl "
              ></motion.div>
            </div>
            <motion.div
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 1,
                delay: 2,
              }}
              initial={{
                opacity: 0,
              }}
              className=" w-72 h-[338px] rounded-xl flex flex-col items-center bg-customGray shadow-inner shadow-black mt-[-14px]"
            >
              <img src="./threads.png" alt="threads" className="w-12 py-3" />
              <p className="fontScopeOne text-customWhite text-center text-xl px-3">
                Dans le cadre d’apprentissage de{" "}
                <span className="text-customRed">React.js</span>, nous avons
                réalisé un site reprenant les principes de{" "}
                <span className="text-customRed">Threads.</span> <br /> <br />{" "}
                Projet validé et accessible via{" "}
                <a
                  href="https://threads-one-sage.vercel.app/login"
                  className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
                  target="_blank"
                >
                  ce lien
                </a>
              </p>
            </motion.div>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <motion.div
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.8,
            }}
            initial={{
              opacity: 0,
            }}
            className=" w-80 h-76  rounded-xl flex flex-col items-center bg-customGray shadow-inner shadow-black"
          >
            {" "}
            <img src="./pokedex.png" alt="pokedex" className="w-40" />
            <p className="fontScopeOne text-customWhite text-center text-xl px-3">
              Nous avons eu pour projet de développer un{" "}
              <span className="text-customRed">pokedex</span> regroupant les
              pokémons existant et de permettre la création de son propre
              pokémon. <br /> <br />
              Projet validé et accessible via <br />
              <a
                href="https://pokedex-eee56.web.app/"
                className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
                target="_blank"
              >
                ce lien
              </a>
            </p>
          </motion.div>
          <motion.div
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 1.4,
            }}
            initial={{
              opacity: 0,
            }}
            className=" w-80 h-36 shadow-black shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] rounded-xl "
          ></motion.div>
          <motion.div
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
              delay: 1.4,
            }}
            initial={{
              opacity: 0,
            }}
            className=" w-80 h-[298px] rounded-xl flex flex-col items-center bg-customGray shadow-inner shadow-black"
          >
            <img src="/twitter.png" alt="twitter" className="w-20" />
            <p className="fontScopeOne text-customWhite text-center text-xl px-3">
              Comme premier réseau social, nous devions développer un site
              identique au maximum à celui de{" "}
              <span className="text-customRed">Twitter.</span> <br /> <br />{" "}
              Projet validé et accessible via <br />
              <a
                href="https://twitter-2b0e9.web.app/"
                className="text-customRed hover:drop-shadow-red hover:opacity-95 duration-150"
                target="_blank"
              >
                ce lien
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
