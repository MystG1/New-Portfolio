import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import Nav from "../components/Nav";

export default function Registered() {
  return (
    <div className="bg-customGray h-screen">
      <Nav />
      <div className="flex flex-col gap-6 items-center justify-center pt-52">
        <motion.div
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 1,
          }}
          initial={{
            opacity: 0,
            y: -30,
            scale: 0.5,
          }}
        >
          <img src="/validateIcon.jpg" alt="validate" />
        </motion.div>
        <motion.div
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          transition={{
            ease: "easeInOut",
            delay: 0.8,
            duration: 1,
          }}
          initial={{
            opacity: 0,
            x: -200,
            scale: 1,
          }}
        >
          <p
            className="fontKoulen
        text-slate-100 text-center text-7xl"
          >
            Votre demande a ete transmise !
          </p>
          <p className="fontRoboto text-slate-100 text-center "></p>
        </motion.div>
        <NavLink to="/home" className="w-full">
          <motion.div
            className="bg-customRedButton w-2/6 h-16 flex justify-center items-center rounded-xl mx-auto mt-12 hover:cursor-pointer hover:brightness-125 duration-500"
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              ease: "easeInOut",
              delay: 1.8,
              duration: 1,
            }}
            initial={{
              opacity: 0,

              scale: 1,
            }}
          >
            <div>
              <p className="fontGelasio text-white text-3xl text-center ">
                Retour à l'accueil
              </p>
            </div>
          </motion.div>
        </NavLink>
      </div>
    </div>
  );
}
