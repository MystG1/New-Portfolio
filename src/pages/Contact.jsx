import { useState } from "react";
import Nav from "../components/Nav";
import { useForm } from "react-hook-form";
import { collection, addDoc, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import app from "../../firebase";
import { SocialIcon } from "react-social-icons";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";

export default function Contact() {
  const isMobile = useMediaQuery({ query: `(max-width: 839px)` });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const invalidCharsRegex = /^[^<>/&#]*$/;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleMessageSubmit = async (formData) => {
    setLoading(true);

    try {
      await addDoc(collection(getFirestore(), "messages"), {
        nickname: formData.nickname,
        lastname: formData.lastname,
        message: formData.message,

        timestamp: new Date(),
      });

      navigate("/registered");
      setLoading(false);
    } catch (error) {
      toast.error(`Une erreur est survenue: ${error.message}`);
      console.log(error);
      setLoading(false);
    }
  };
  return (
    <div>
      <div className="fixedNavbar">
        <Nav />
      </div>
      <p className="pt-20 pb-5 text-center bg-customGray fontRobotoLight text-3xl text-customWhite">
        Contact
      </p>
      <div className="bg-custom-gradient w-full h-10 pt-5"></div>
      <div className="flex flex-col items-center">
        <div className="h-full bg-customGray w-9/12 pb-10 drop-shadow-black">
          <motion.form
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 2,
            }}
            initial={{
              opacity: 0,
            }}
            onSubmit={handleSubmit(handleMessageSubmit)}
            className="flex flex-col items-center"
          >
            <div className="flex flex-col">
              <div
                className={`flex ${
                  isMobile ? "gap-4 flex-col" : "gap-56"
                } pt-6 `}
              >
                <div className="flex flex-col items-center ">
                  <p className=" text-slate-100 fontRoboto pb-">Prénom</p>
                  <input
                    type="text"
                    {...register("nickname", {
                      required: true,
                      pattern: {
                        value: invalidCharsRegex,
                        message: "caractères invalides.",
                      },
                    })}
                    maxLength={"20"}
                    className={` text-slate-100 fontRoboto text-center rounded-xl ${
                      isMobile ? "" : "w-[250px]"
                    }  py-2 bg-customGrayLight shadow-inner shadow-black border-b border-customRed`}
                  />
                  {errors.nickname && (
                    <p className="error fontRoboto text-customRed pt-1">
                      {errors.nickname.message}
                    </p>
                  )}
                </div>
                <div className="flex flex-col items-center">
                  <p className=" text-slate-100 fontRoboto">Nom</p>
                  <input
                    type="text"
                    {...register("lastname", {
                      required: true,
                      pattern: {
                        value: invalidCharsRegex,
                        message: "caractères invalides.",
                      },
                    })}
                    maxLength={"20"}
                    className={` text-slate-100 fontRoboto text-center rounded-xl ${
                      isMobile ? "" : "w-[250px]"
                    } py-2 bg-customGrayLight shadow-inner shadow-black border-b border-customRed `}
                  />
                  {errors.lastname && (
                    <p className="error fontRoboto text-customRed pt-1">
                      {errors.lastname.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-center pt-8">
                {" "}
                <p className=" text-slate-100 fontRoboto ">Adresse email</p>
                <input
                  type="email"
                  {...register("email", {
                    required: true,
                    pattern: {
                      value: invalidCharsRegex,
                      message: "L'email contient des caractères invalides.",
                    },
                  })}
                  maxLength={"40"}
                  className=" text-slate-100 w-full fontRoboto text-center rounded-xl px-3 py-2 bg-customGrayLight shadow-inner shadow-black border-b border-customRed "
                />
                {errors.email && (
                  <p className="error fontRoboto text-customRed pt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col items-center pt-5">
                <p className=" text-slate-100 fontRoboto">Message</p>
                <textarea
                  type="text"
                  {...register("message", {
                    required: true,
                    pattern: {
                      value: invalidCharsRegex,
                      message: "caractères invalides.",
                    },
                  })}
                  className=" w-full max-h-72 min-h-72 text-slate-100 fontRoboto text-center rounded-xl px-3 py-2 bg-customGrayLight shadow-inner shadow-black border-b border-x border-customRed "
                />
                {errors.message && (
                  <p className="error fontRoboto text-customRed pt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className={`bg-customRedButton fontGelasio text-slate-100 ${
                  isMobile ? "w-full text-xl" : "text-2xl w-2/6"
                }  h-16 flex justify-center items-center rounded-xl mx-auto mt-12 mb-10 hover:cursor-pointer hover:brightness-125 duration-500`}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <svg
                      className="animate-spin h-8 w-8 mr-3 border-t-2 border-bg-white rounded-full"
                      viewBox="0 0 24 24"
                    >
                      {/* SVG path for spinner here */}
                    </svg>
                    Loading...
                  </div>
                ) : (
                  "Envoyer"
                )}
              </button>
            </div>
          </motion.form>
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
            className="flex flex-col items-center pt-10"
          >
            <p
              className={`fontRobotoLight ${
                isMobile ? "text-xl" : "text-3xl"
              } text-customWhite pb-3`}
            >
              Mes réseaux
            </p>
            <div className="w-6/12 border-y min-w-56 border-customRed py-3 flex justify-center gap-10 ">
              <SocialIcon
                url="https://github.com/MystG1"
                bgColor="#B00633"
                fgColor="#171717"
                target="_blank"
                className="hover:brightness-125 duration-500"
              />
              <SocialIcon
                url="https://www.linkedin.com/in/ga%C3%ABtan-ferron-a952bb19b/"
                bgColor="#B00633"
                fgColor="#171717"
                target="_blank"
                className="hover:brightness-125 duration-500"
              />
              <SocialIcon
                url="https://www.instagram.com/gaetan.ferron5/"
                bgColor="#B00633"
                fgColor="#171717"
                target="_blank"
                className="hover:brightness-125 duration-500"
              />
              <SocialIcon
                url="https://www.codingame.com/profile/ac2a284139ef6c3dd698aef4f1862e911585395"
                bgColor="#B00633"
                fgColor="#171717"
                target="_blank"
                className="hover:brightness-125 duration-500"
              />
            </div>
            <p
              className={`fontRobotoLight text-customWhite ${
                isMobile ? "text-sm text-center" : "text-lg"
              } pt-3`}
            >
              Vous pouvez aussi me contacter directement par mail à l’adresse
              suivante{" "}
            </p>
            <p
              className={`text-customRed ${
                isMobile ? "" : "text-xl"
              } fontKarma pt-1`}
            >
              contact@gaetan-ferron.com
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
