import { useState } from "react";
import Nav from "../components/Nav";
import { motion } from "framer-motion";
import PokemonDefault from "../components/Cards/PokemonDefault";
import PokemonOnClick from "../components/Cards/PokemonOnClick";
import JoinUpDefault from "../components/Cards/JoinUpDefault";
import JoinUpOnClick from "../components/Cards/JoinUpOnClick";
import PenduOnClick from "../components/Cards/PenduOnClick";
import PenduDefault from "../components/Cards/PenduDefault";
import ThreadOnClick from "../components/Cards/ThreadOnClick";
import ThreadDefault from "../components/Cards/ThreadDefault";
import TwitterOnClick from "../components/Cards/TwitterOnClick";
import TwitterDefault from "../components/Cards/TwitterDefault";
import { useMediaQuery } from "react-responsive";
import ProjectsPhone from "../components/ProjectsPhone";

export default function Projets() {
  const [pokemonCard, setPokemonCard] = useState(false);
  const [joinUpCard, setJoinUpCard] = useState(false);
  const [penduCard, setPenduCard] = useState(false);
  const [threadCard, setThreadCard] = useState(false);
  const [twitterCard, setTwitterCard] = useState(false);
  const isMobile = useMediaQuery({ query: `(max-width: 839px)` });
  const handlePokemonClick = () => {
    setPokemonCard(true);
  };

  const handlePokemonExit = () => {
    setPokemonCard(false);
  };
  const handleJoinUpClick = () => {
    setJoinUpCard(true);
  };

  const handleJoinUpExist = () => {
    setJoinUpCard(false);
  };
  const handlePenduClick = () => {
    setPenduCard(true);
  };

  const handlePenduExist = () => {
    setPenduCard(false);
  };

  const handleThreadClick = () => {
    setThreadCard(true);
  };

  const handleThreadExist = () => {
    setThreadCard(false);
  };

  const handleTwitterClick = () => {
    setTwitterCard(true);
  };

  const handleTwitterExist = () => {
    setTwitterCard(false);
  };

  return (
    <div className="bg-customGrayLight">
      <div className="fixedNavbar ">
        <Nav />
      </div>
      {isMobile ? (
        <ProjectsPhone />
      ) : (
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
              className={` w-72 h-96 rounded-xl justify-center flex flex-col items-center ${
                penduCard ? "cardBackground " : "bg-customGray"
              } shadow-inner shadow-black`}
              onMouseOver={handlePenduClick}
              onMouseLeave={handlePenduExist}
            >
              {penduCard ? <PenduOnClick /> : <PenduDefault />}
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
              className={`w-[600px] h-[380px] rounded-xl flex flex-col justify-center items-center ${
                joinUpCard ? "cardBackground" : "bg-customGray"
              } shadow-inner shadow-black`}
              onMouseOver={handleJoinUpClick}
              onMouseLeave={handleJoinUpExist}
            >
              {joinUpCard ? <JoinUpOnClick /> : <JoinUpDefault />}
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
                className={` ${
                  threadCard ? "cardBackground" : ""
                } w-72 h-[338px] justify-center rounded-xl flex flex-col items-center bg-customGray shadow-inner shadow-black mt-[-14px]`}
                onMouseOver={handleThreadClick}
                onMouseLeave={handleThreadExist}
              >
                {threadCard ? <ThreadOnClick /> : <ThreadDefault />}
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
              className={`w-80 h-[318px]  rounded-xl hover:cursor-default flex flex-col items-center justify-center ${
                pokemonCard ? "cardBackground" : "bg-customGray"
              } shadow-inner shadow-black`}
              onMouseOver={handlePokemonClick}
              onMouseLeave={handlePokemonExit}
            >
              {pokemonCard ? <PokemonOnClick /> : <PokemonDefault />}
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
              className={`${
                twitterCard ? "cardBackground" : ""
              } w-80 h-[298px] rounded-xl justify-center flex flex-col items-center bg-customGray shadow-inner shadow-black`}
              onMouseOver={handleTwitterClick}
              onMouseLeave={handleTwitterExist}
            >
              {twitterCard ? <TwitterOnClick /> : <TwitterDefault />}
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
