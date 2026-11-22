import { NavLink, Link } from "react-router-dom";
import {
  BsInstagram,
  BsFacebook,
  BsPinterest,
  BsTwitter,
} from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="w-full my-5 px-9 text-[16px] flex justify-between gap-11 text-black">
      <div>
        <Link to="/">
          <div className="flex items-center">
            <img
              src="public/beryl.png"
              className="object-cover h-14 w-10"
              alt="beryl"
            />
            <p className="text-[40px] font-semibold">BERYL</p>
          </div>
        </Link>

        <div className="flex items-center gap-5 text-2xl">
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

      <div className="flex justify-between gap-15">
        <div className="flex items-baseline justify-center ">
          <h3 className="text-gray-300 mx-5">HELP AND INFO</h3>
          <ul>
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

        <div className="flex items-baseline justify-end">
          <h3 className="text-gray-300 mx-5">COOPERATION</h3>
          <ul>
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
    </footer>
  );
}
