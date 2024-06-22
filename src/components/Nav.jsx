import { NavLink } from "react-router-dom";

export default function Nav() {
  return (
    <div className="bg-customGray py-2 drop-shadow-black ">
      <nav className="flex items-center px-20">
        <p className="fontKarma text-customWhite">
          Ferron Gaëtan <span className="text-customRed">|</span>
        </p>
        <div className=" flex-1 flex items-center justify-center pl-56">
          <img src="./lightning.png" alt="eclair" className="w-8 ml-[-25px]" />
        </div>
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
            Accueil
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
            Mes projets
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
            Contact
          </NavLink>
        </div>
      </nav>
    </div>
  );
}
