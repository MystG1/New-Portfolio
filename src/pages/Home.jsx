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
      </div>
    </div>
  );
}
