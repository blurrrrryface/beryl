import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import {
  BsInstagram,
  BsFacebook,
  BsPinterest,
  BsTwitter,
  BsChevronDown,
} from "react-icons/bs";

export default function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="w-full my-5 px-4 lg:px-9 text-[16px] flex flex-col lg:flex-row justify-between gap-11 text-black">
      <div className="flex flex-col gap-3 items-center lg:items-start">
        <Link to="/">
          <div className="flex items-center">
            <img
              src="/beryl.png"
              className="object-cover h-9 w-7 lg:h-14 lg:w-10"
              alt="beryl"
            />
            <p className="text-2xl lg:text-[40px] font-semibold">BERYL</p>
          </div>
        </Link>

        <div className="flex items-center gap-5 lg:text-2xl">
          <Link
            className="hover:text-beryl transition"
            to="https://www.instagram.com/"
          >
            <BsInstagram />
          </Link>
          <Link
            className="hover:text-beryl transition"
            to="https://www.facebook.com/"
          >
            <BsFacebook />
          </Link>
          <Link
            className="hover:text-beryl transition"
            to="https://ru.pinterest.com/pin/323837029442062823/"
          >
            <BsPinterest />
          </Link>
          <Link className="hover:text-beryl transition" to="https://x.com/">
            <BsTwitter />
          </Link>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between lg:gap-15">
        <div className="flex flex-col lg:flex-row lg:items-baseline justify-center ">
          <button
            type="button"
            onClick={() => toggleSection("help")}
            className="w-full flex items-center justify-between py-3 font-semibold lg:text-gray-300 lg:font-normal lg:w-auto lg:mx-5 lg:py-0 lg:pointer-events-none"
          >
            <span>HELP AND INFO</span>
            <BsChevronDown
              className={`lg:hidden transition-transform duration-300 ${openSection === "help" ? "rotate-180" : ""}`}
            />
          </button>
          <div
            className={`grid transition-[grid-template-rows] duration-300 ease-in-out lg:grid-rows-[1fr] ${openSection === "help" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          >
            <ul className="overflow-hidden">
              <li>
                <NavLink className="hover:text-beryl transition" to="">
                  RETURNS AND COMPLAINTS
                </NavLink>
              </li>
              <li>
                <NavLink className="hover:text-beryl transition" to="">
                  DELIVERY & PAYMENT
                </NavLink>
              </li>
              <li>
                <NavLink className="hover:text-beryl transition" to="">
                  FAQ
                </NavLink>
              </li>
              <li>
                <NavLink className="hover:text-beryl transition" to="">
                  CONTACT US
                </NavLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-baseline justify-center">
          <button
            type="button"
            onClick={() => toggleSection("cooperation")}
            className="w-full flex items-center justify-between py-3 font-semibold lg:text-gray-300 lg:font-normal lg:w-auto lg:mx-5 lg:py-0 lg:pointer-events-none"
          >
            <span>COOPERATION</span>
            <BsChevronDown
              className={`lg:hidden transition-transform duration-300 ${openSection === "cooperation" ? "rotate-180" : ""}`}
            />
          </button>

          <div
            className={`grid transition-[grid-template-rows] duration-300 ease-in-out lg:grid-rows-[1fr] ${openSection === "cooperation" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          >
            <ul className="overflow-hidden">
              <li>
                <NavLink className="hover:text-beryl transition" to="">
                  MEDIA
                </NavLink>
              </li>
              <li>
                <NavLink className="hover:text-beryl transition" to="">
                  BRAND FILES
                </NavLink>
              </li>
              <li>
                <NavLink className="hover:text-beryl transition" to="">
                  ABOUT BERYL
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
