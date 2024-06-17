import Nav from "../components/Nav";
import WaveBackground from "../components/WaveBackground";

export default function Home() {
  return (
    <div>
      <div className="fixedNavbar">
        <Nav />
      </div>
      <WaveBackground />
      <div className="bg-customGrayLight drop-shadow-black flex flex-col items-center">
        <div className=" w-9/12 pb-10 bg-customGray drop-shadow-black flex flex-col items-center ">
          <div className="w-9/12">
            <p className="fontRobotoLight text-customWhite text-4xl pt-5 text-center">
              Ce que je propose...
            </p>
            <div className="flex border-b-2 border-customRed pb-5 items-center w-3/6 pt-11 ml-20">
              <img src="./tablette.png" alt="tablette" className="w-24 h-28" />
              <div className="flex flex-col items-start text-customWhite text-xl pl-8 ">
                <p className="fontRoboto">Web design</p>
                <p className="fontRobotoLight">
                  Imagination et création d’un design moderne et unique qui{" "}
                  répond à votre charte graphique et assure à vos clients une
                  expérience utilisateur irréprochable. (création de logo et{" "}
                  éléments graphiques)
                </p>
              </div>
            </div>
            <div className="flex border-b-2 border-customRed pb-5 items-center w-3/6 pt-11 ml-auto mr-20">
              <div className="flex flex-col items-end text-customWhite text-xl pl-8 ">
                <p className="fontRoboto">Développement</p>
                <p className="fontRobotoLight text-right">
                  Développement de votre site internet à l’aide des dernières
                  technologies et bonnes pratiques pour assurer un code de
                  qualité et un site fonctionnel.
                </p>
              </div>
              <img
                src="./ordinateur.png"
                alt="ordinateur"
                className=" pl-4 h-28"
              />
            </div>
            <div className="flex border-b-2 border-customRed pb-5 items-center w-3/6 pt-11 ml-20">
              <img
                src="./maintenance.png"
                alt="maintenance"
                className="w-24 h-24"
              />
              <div className="flex flex-col items-start text-customWhite text-xl pl-8 ">
                <p className="fontRoboto">Maintenance</p>
                <p className="fontRobotoLight">
                  Etude et réparation de votre site internet pour quelconque
                  dysfonctionnement afin de fournir à votre entreprise un outil
                  de travail efficace et qui ne comporte aucun problème.
                </p>
              </div>
            </div>
            <div className="flex border-b-2 border-customRed pb-5 items-center w-3/6 pt-11 ml-auto mr-20">
              <div className="flex flex-col items-end text-customWhite text-xl pl-8 ">
                <p className="fontRoboto">Hébergement</p>
                <p className="fontRobotoLight text-right">
                  Prise en charge de l’hébergement de votre site internet auprès
                  de services tiers pour vous faire économiser le plus de temps
                  possible.
                </p>
              </div>
              <img src="./serveur.png" alt="serveur" className=" pl-4 h-28" />
            </div>
            <div className="flex flex-col items-center pt-6">
              <p className="fontRobotoLight text-customWhite opacity-75 text-2xl">
                Pour toutes informations supplémentaires :
              </p>
              <div className="bg-customRedButton w-3/6 h-16 flex justify-center items-center rounded-xl mt-5">
                <p className="fontGelasio text-white text-3xl text-center">
                  Contactez-moi
                </p>
              </div>
            </div>
          </div>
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
            <div className="flex flex-col items-center">
              <img src="./flamme.png" alt="flamme" className="w-24 pt-5" />
              <p className="text-xl text-customWhite fontRoboto pt-2">Etudes</p>
              <p className="text-xl text-customWhite fontRobotoLight text-center pt-2 border-b-2 border-customRed pb-10">
                J’ai commencé mes études de développement informatique en 2023{" "}
                <br />
                en sein de la formation BelieveMy, fondé par Louis-Nicolas
                Leuillet. <br /> <br /> Partant de zéro, cette formation m’a
                apporté tous les bagages nécessaires pour <br /> vous fournir un
                travail de qualité, respectant les nouvelles normes de <br />
                développement pour faire apparaître votre site en tête des SERP.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src="./formation.png"
                alt="formation"
                className="w-32 pt-5"
              />
              <p className="text-xl text-customWhite fontRoboto pt-2">
                Certification
              </p>
              <p className="text-xl text-customWhite fontRobotoLight text-center pt-2 border-b-2 border-customRed pb-10">
                Mon expérience sera bientôt mise à l’épreuve pour le passage de
                la certification <br /> RNCP de niveau 5 “Développeur web et web
                mobile”. <br /> <br /> Cette certification me permettra de
                justifier de mon niveau d’expérience avec un <br /> diplôme
                reconnu par l’état. Cet examen est fixé et sera passé courant
                2024.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src="./entrepreneur.png"
                alt="entrepreneur"
                className="w-24 pt-5"
              />
              <p className="text-xl text-customWhite fontRoboto pt-2">
                Entrepreneur
              </p>
              <p className="text-xl text-customWhite fontRobotoLight text-center pt-2">
                Aujourd’hui ayant décidé de vivre de ma passion, j’ai pour
                projet de créer ma micro-entreprise <br /> de développement web
                pour partager ma créativité et mon expérience <br /> au plus
                grand nombre. <br /> <br /> Un véritable tournant pour les
                entreprises, un site internet est la principale <br /> source
                d’information vers laquelle les utilisateurs se tournent
                lorsqu’ils <br /> sont à la recherche d’informations. <br />{" "}
                <br /> Alors n’attendez plus, si vous avez pour projet de créer
                un site web, contactez-moi <br /> et ensemble, bâtissons votre
                image numérique.
              </p>
            </div>
            <div className="bg-customRedButton w-2/6 h-14 flex justify-center items-center rounded-xl mt-5">
              <p className="fontGelasio text-white text-2xl text-center">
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
