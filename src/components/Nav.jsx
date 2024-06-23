import { NavLink } from "react-router-dom";
import { useMediaQuery } from "react-responsive";

export default function Nav() {
  const isMobile = useMediaQuery({ query: `(max-width: 839px)` });
  return (
    <div className="bg-customGray py-2 drop-shadow-black min-h-16 ">
      <nav className="flex items-center px-20 justify-center">
        {isMobile ? (
          ""
        ) : (
          <p className="fontKarma text-customWhite">
            Ferron Gaëtan <span className="text-customRed">|</span>
          </p>
        )}
        {isMobile ? (
          ""
        ) : (
          <div className=" flex-1 flex items-center justify-center pl-56">
            <img
              src="./lightning.png"
              alt="eclair"
              className="w-8 ml-[-25px]"
            />
          </div>
        )}
        <div className="fontKarma flex gap-14">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              ` ${
                isActive
                  ? "text-customRed drop-shadow-red"
                  : "text-customWhite hover:drop-shadow-red hover:text-customRed hover:opacity-100 duration-150 "
              }`
            }
          >
            {isMobile ? (
              <div className="flex flex-col items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-8"
                >
                  <path d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
                <p className=" text-xs">Accueil</p>
              </div>
            ) : (
              "Accueil"
            )}
          </NavLink>
          <NavLink
            to="/projets"
            className={({ isActive }) =>
              ` ${
                isActive
                  ? "text-customRed drop-shadow-red"
                  : "text-customWhite hover:drop-shadow-red hover:text-customRed hover:opacity-100 duration-150 "
              }`
            }
          >
            {isMobile ? (
              <div className="flex flex-col items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
                  />
                </svg>
                <p className=" text-xs">Projets</p>
              </div>
            ) : (
              "Mes projets"
            )}
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              ` ${
                isActive
                  ? "text-customRed drop-shadow-red"
                  : "text-customWhite hover:drop-shadow-red hover:text-customRed hover:opacity-100 duration-150 "
              }`
            }
          >
            {isMobile ? (
              <div className="flex flex-col items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
                <p className=" text-xs">Contact</p>
              </div>
            ) : (
              "Contact"
            )}
          </NavLink>
        </div>
      </nav>
    </div>
  );
}
