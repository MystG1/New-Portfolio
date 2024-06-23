import Nav from "../components/Nav";
import WaveBackground from "../components/WaveBackground";
import { motion } from "framer-motion";
import tablette from "/tablette.png";
import ordinateur from "/ordinateur.png";
import maintenance from "/maintenance.png";
import serveur from "/serveur.png";
import flamme from "/flamme.png";
import formation from "/formation.png";
import entrepreneur from "/entrepreneur.png";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
export default function Home() {
  const navigate = useNavigate();
  const isMobile = useMediaQuery({ query: `(max-width: 839px)` });
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <div>
      <div className="fixedNavbar">
        <Nav />
      </div>
      <WaveBackground />
      <div className="bg-customGrayLight drop-shadow-black flex flex-col items-center">
        <div className=" w-9/12 pb-10 bg-customGray drop-shadow-black flex flex-col items-center ">
          <motion.div
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 2,
              delay: 1.5,
            }}
            initial={{
              opacity: 0,
            }}
            className="w-9/12"
          >
            <p
              className={`fontRobotoLight text-customWhite ${
                isMobile ? "text-xl" : "text-4xl"
              } pt-5 text-center`}
            >
              Ce que je propose...
            </p>
            {[
              {
                img: tablette,
                alt: "tablette",
                title: "Web design",
                description:
                  "Imagination et création d’un design moderne et unique qui répond à votre charte graphique et assure à vos clients une expérience utilisateur irréprochable. (création de logo et éléments graphiques)",
                className: isMobile ? "" : "ml-20",
                imgClass: isMobile ? "w-12 h-22" : "w-24 h-28",
                textAlign: isMobile ? "text-center" : "",
              },
              {
                img: ordinateur,
                alt: "ordinateur",
                title: "Développement",
                description:
                  "Développement de votre site internet à l’aide des dernières technologies et bonnes pratiques pour assurer un code de qualité et un site fonctionnel.",
                className: isMobile ? "" : "ml-auto mr-20",
                imgClass: isMobile ? "h-14" : " h-28",
                textAlign: isMobile ? "text-center" : "text-right",
              },
              {
                img: maintenance,
                alt: "maintenance",
                title: "Maintenance",
                description:
                  "Etude et réparation de votre site internet pour quelconque dysfonctionnement afin de fournir à votre entreprise un outil de travail efficace et qui ne comporte aucun problème.",
                className: isMobile ? "" : "ml-20",
                imgClass: isMobile ? "w-12 h-12" : "w-24 h-24",
                textAlign: isMobile ? "text-center" : "",
              },
              {
                img: serveur,
                alt: "serveur",
                title: "Hébergement",
                description:
                  "Prise en charge de l’hébergement de votre site internet auprès de services tiers pour vous faire économiser le plus de temps possible.",
                className: isMobile ? "" : "ml-auto mr-20",
                imgClass: isMobile ? "h-14" : " h-28",
                textAlign: isMobile ? "text-center" : "text-right",
              },
            ].map((section, index) => (
              <motion.div
                key={index}
                className={`flex ${
                  isMobile ? "flex-col items-center" : "w-3/6"
                } border-b-2 border-customRed pb-5 items-center  pt-11 ${
                  section.className
                }`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 1 }}
                transition={{ duration: 1 }}
                variants={variants}
              >
                <img
                  src={section.img}
                  alt={section.alt}
                  className={section.imgClass}
                />
                <div
                  className={`flex flex-col  text-customWhite ${
                    isMobile ? "" : "text-xl"
                  } ${isMobile ? "" : "pl-8"} ${section.textAlign}`}
                >
                  <p className="fontRoboto">{section.title}</p>
                  <p className="fontRobotoLight">{section.description}</p>
                </div>
              </motion.div>
            ))}
            <div className="flex flex-col items-center pt-6">
              <p
                className={`fontRobotoLight text-customWhite opacity-75 ${
                  isMobile ? "text-center" : "text-2xl"
                } `}
              >
                Pour toutes informations supplémentaires :
              </p>
              <div
                className={`bg-customRedButton ${
                  isMobile ? "w-5/6 h-10" : "w-3/6 h-16"
                } flex justify-center items-center rounded-xl mt-5 hover:cursor-pointer hover:brightness-125 duration-500`}
                onClick={() => navigate("/contact")}
              >
                <p
                  className={`fontGelasio text-white ${
                    isMobile ? "" : "text-3xl"
                  } text-center`}
                >
                  Contactez-moi
                </p>
              </div>
            </div>
          </motion.div>
        </div>
        {/* Qui suis-je */}
        <div className="flex flex-col items-center bg-customGray w-full">
          <p className="text-3xl text-customWhite fontRobotoLight pt-5">
            Qui suis-je ?
          </p>
          <img src="./moi.png" alt="moi" className=" w-64" />
          <p className="text-3xl text-customWhite fontRobotoLight">
            Ferron Gaëtan
          </p>
          <p className="text-xl text-customWhite fontRoboto">Développeur web</p>
          <div className="bg-custom-gradient w-full mt-12 h-10 pt-5"></div>
          <div className="flex flex-col items-center gap-14">
            {[
              {
                img: flamme,
                alt: "flamme",
                title: "Etudes",
                description: `J’ai commencé mes études de développement informatique en 2023
            en sein de la formation BelieveMy, fondé par Louis-Nicolas
            Leuillet. Partant de zéro, cette formation m’a apporté tous les bagages nécessaires pour vous fournir un
            travail de qualité, respectant les nouvelles normes de
            développement pour faire apparaître votre site en tête des SERP.`,
                imgClass: "w-24 pt-5",
              },
              {
                img: formation,
                alt: "formation",
                title: "Certification",
                description: `Mon expérience sera bientôt mise à l’épreuve pour le passage de
            la certification RNCP de niveau 5 “Développeur web et web
            mobile”. Cette certification me permettra de
            justifier de mon niveau d’expérience avec un diplôme
            reconnu par l’état. Cet examen est fixé et sera passé courant
            2024.`,
                imgClass: "w-32 pt-5",
              },
              {
                img: entrepreneur,
                alt: "entrepreneur",
                title: "Entrepreneur",
                description: `Aujourd’hui ayant décidé de vivre de ma passion, j’ai pour
            projet de créer ma micro-entreprise de développement web
            pour partager ma créativité et mon expérience au plus
            grand nombre. Un véritable tournant pour les
            entreprises, un site internet est la principale source
            d’information vers laquelle les utilisateurs se tournent
            lorsqu’ils sont à la recherche d’informations. Alors n’attendez plus, si vous avez pour projet de créer
            un site web, contactez-moi et ensemble, bâtissons votre
            image numérique.`,
                imgClass: "w-24 pt-5",
              },
            ].map((section, index) => (
              <motion.div
                key={index}
                className={`flex flex-col items-center ${
                  isMobile ? "" : "w-3/6"
                }`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
                variants={variants}
              >
                <img
                  src={section.img}
                  alt={section.alt}
                  className={section.imgClass}
                />
                <p className="text-xl text-customWhite fontRoboto pt-2">
                  {section.title}
                </p>
                <p
                  className={` ${
                    isMobile ? "" : "text-xl"
                  } text-customWhite fontRobotoLight text-center pt-2 border-b-2 border-customRed pb-10`}
                >
                  {section.description}
                </p>
              </motion.div>
            ))}
            <div
              className={`bg-customRedButton ${
                isMobile ? "w-5/6 h-10" : "w-2/6 h-16"
              } flex justify-center items-center rounded-xl mt-5 hover:cursor-pointer hover:brightness-125 duration-500`}
              onClick={() => navigate("/contact")}
            >
              <p
                className={`fontGelasio text-white ${
                  isMobile ? "" : "text-3xl"
                } text-center`}
              >
                Contactez-moi
              </p>
            </div>
          </div>
          <div className="bg-custom-gradient w-full mt-12 h-10 pt-5"></div>
        </div>
      </div>
    </div>
  );
}
