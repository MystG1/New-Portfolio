import { motion } from "framer-motion";
import { useState } from "react";

import PokemonDefaultPhone from "../components/CardsPhone/PokemonDefaultPhone";
import PokemonOnClickPhone from "../components/CardsPhone/PokemonOnClickPhone";
import JoinUpDefaultPhone from "../components/CardsPhone/JoinUpDefaultPhone";
import JoinUpOnClickPhone from "../components/CardsPhone/JoinUpOnClickPhone";
import PenduOnClickPhone from "../components/CardsPhone/PenduOnClickPhone";
import PenduDefaultPhone from "../components/CardsPhone/PenduDefaultPhone";
import ThreadOnClickPhone from "../components/CardsPhone/ThreadOnClickPhone";
import ThreadDefaultPhone from "../components/CardsPhone/ThreadDefaultPhone";
import TwitterOnClickPhone from "../components/CardsPhone/TwitterOnClickPhone";
import TwitterDefaultPhone from "../components/CardsPhone/TwitterDefaultPhone";

export default function ProjectsPhone() {
  const [pokemonCard, setPokemonCard] = useState(false);
  const [joinUpCard, setJoinUpCard] = useState(false);
  const [penduCard, setPenduCard] = useState(false);
  const [threadCard, setThreadCard] = useState(false);
  const [twitterCard, setTwitterCard] = useState(false);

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
    <div className="flex flex-col items-center pt-20">
      <motion.div
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
        }}
        initial={{
          opacity: 0,
        }}
        className="bg-customRedButton w-[300px] max-w-[300px] h-10 flex justify-center items-center rounded-xl mb-5"
      >
        <p className="fontGelasio text-white text-xl text-center">
          Mes projets d'étude
        </p>
      </motion.div>
      <motion.div
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 0.7,
        }}
        initial={{
          opacity: 0,
        }}
        className=" w-72 h-52 mb-5 shadow-black shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] rounded-xl bg-customGray flex flex-col justify-center"
        onMouseOver={handlePenduClick}
        onMouseLeave={handlePenduExist}
      >
        {penduCard ? <PenduOnClickPhone /> : <PenduDefaultPhone />}
      </motion.div>
      <motion.div
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 1.1,
        }}
        initial={{
          opacity: 0,
        }}
        className=" w-72 h-72 mb-5 shadow-black shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] rounded-xl bg-customGray flex flex-col justify-center"
        onMouseOver={handleJoinUpClick}
        onMouseLeave={handleJoinUpExist}
      >
        {joinUpCard ? <JoinUpOnClickPhone /> : <JoinUpDefaultPhone />}
      </motion.div>
      <motion.div
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 1.5,
        }}
        initial={{
          opacity: 0,
        }}
        className=" w-72 h-72 mb-5 shadow-black shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] rounded-xl  bg-customGray flex flex-col justify-center"
        onMouseOver={handleThreadClick}
        onMouseLeave={handleThreadExist}
      >
        {threadCard ? <ThreadOnClickPhone /> : <ThreadDefaultPhone />}
      </motion.div>
      <motion.div
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 1.9,
        }}
        initial={{
          opacity: 0,
        }}
        className=" w-72 h-52 mb-5 shadow-black shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] rounded-xl bg-customGray flex flex-col justify-center"
        onMouseOver={handlePokemonClick}
        onMouseLeave={handlePokemonExit}
      >
        {pokemonCard ? <PokemonOnClickPhone /> : <PokemonDefaultPhone />}
      </motion.div>
      <motion.div
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 2.3,
        }}
        initial={{
          opacity: 0,
        }}
        className=" w-72 h-52 mb-5 shadow-black shadow-[inset_0_4px_10px_rgba(0,0,0,0.6)] rounded-xl bg-customGray flex flex-col justify-center"
        onMouseOver={handleTwitterClick}
        onMouseLeave={handleTwitterExist}
      >
        {twitterCard ? <TwitterOnClickPhone /> : <TwitterDefaultPhone />}
      </motion.div>
    </div>
  );
}
