import { Link, NavLink } from "react-router-dom";
import { BsCart2, BsHeart, BsPerson } from "react-icons/bs";
import { TbSearch } from "react-icons/tb";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="w-full px-9">
      <div className="grid grid-cols-3 items-center w-full">
        {/*left section*/}
        <nav className="flex items-center gap-7">
          <Link
            className="text-[20px] text-black hover:text-beryl focus:text-beryl transition"
            to="women"
          >
            WOMEN
          </Link>
          <Link
            className=" font-regular text-[20px] text-black hover:text-beryl active:text-beryl transition"
            to="men"
          >
            MEN
          </Link>
          <NavLink
            className="text-[20px] text-black hover:text-beryl active:text-beryl transition"
            to="kids"
          >
            KIDS
          </NavLink>
        </nav>

        {/*center section*/}
        <Link
          className="flex justify-center text-[40px] mt-0 font-semibold text-black"
          to="/"
        >
          <div className="flex items-center">
            <img
              src="public/beryl.png"
              className="object-cover h-14 w-10"
              alt="beryl"
            />
            <p>BERYL</p>
          </div>
        </Link>

        {/*right section*/}
        <div className="flex items-center justify-end gap-7">
          <NavLink className="relative" to="cart">
            <BsCart2 className="text-black text-[20px] hover:text-beryl transition" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-800 text-white text-[12px] rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </NavLink>
          <NavLink to="./WishList">
            <BsHeart className="text-black text-[18px] stroke-[0.2] mt-1.5 hover:text-beryl transition" />
          </NavLink>
          <NavLink to="./UserProfile">
            <BsPerson className="text-black text-[22px] mt-1 hover:text-beryl transition" />
          </NavLink>
        </div>

        <search>
          <form className="group relative flex items-center">
            <TbSearch className="absolute left-4 text-gray-300 group-focus-within:text-black" />
            <input
              className="border  
              border-gray-300 
              focus:border-black 
              rounded-3xl 
              w-64 
              py-1.5 
              px-10 
              leading-none 
              text-black 
              text-[14px] 
              placeholder:text-gray-300 
              outline-none 
              focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] 
              transition "
              type="search"
              id="search"
              name="search"
              placeholder="Search"
            />
          </form>
        </search>

        <nav className="flex justify-center gap-5 text-black text-[16px]">
          <NavLink className="hover:text-beryl transition" to="newSales">
            NEW&SALES
          </NavLink>
          <NavLink className="hover:text-beryl transition" to="shoes">
            SHOES
          </NavLink>
          <NavLink className="hover:text-beryl transition" to="jewerly">
            JEWERLY
          </NavLink>
          <NavLink className="hover:text-beryl transition" to="all">
            ALL
          </NavLink>
          <NavLink className="hover:text-beryl transition" to="accessories">
            ACCESSORIES
          </NavLink>
          <NavLink className="hover:text-beryl transition" to="women">
            CLOTHING
          </NavLink>
        </nav>
        <Link
          className="flex justify-end text-black text-[16px] hover:text-beryl transition"
          to="/admin"
        >
          ADMIN
        </Link>
      </div>
      <div className="my-6"></div>
    </header>
  );
}
