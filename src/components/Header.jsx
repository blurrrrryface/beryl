import { Link } from "react-router-dom";
import { BsCart2, BsHeart, BsPerson } from "react-icons/bs";
import { TbSearch, TbShoppingCart, TbHeart, TbUser } from "react-icons/tb";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="w-full px-4 md:px-6 lg:px-9 pb-4">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full">
        {/*left section*/}
        <nav className="flex items-center gap-7">
          <Link
            className="text-[20px] text-black hover:text-beryl focus:text-beryl transition"
            to="/women"
          >
            WOMEN
          </Link>
          <Link
            className=" font-normal text-[20px] text-black hover:text-beryl active:text-beryl transition"
            to="/men"
          >
            MEN
          </Link>
          <Link
            className="text-[20px] text-black hover:text-beryl active:text-beryl transition"
            to="/kids"
          >
            KIDS
          </Link>
        </nav>

        {/*center section*/}
        <Link
          className="flex justify-center text-[40px] mt-0 font-semibold text-black"
          to="/"
        >
          <div className="flex items-center">
            <img
              src="/beryl.png"
              className="object-cover h-14 w-10"
              alt="beryl"
            />
            <p>BERYL</p>
          </div>
        </Link>

        {/*right section*/}
        <div className="flex items-center justify-end gap-7">
          <Link
            className="relative flex items-center justify-center"
            to="/cart"
          >
            <BsCart2 className="text-black text-[20px] hover:text-beryl transition" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-800 text-white text-[12px] rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <Link to="/women" className="flex items-center justify-center">
            <BsHeart className="text-black text-[18px] translate-y-0.5 stroke-[0.2px] hover:text-beryl transition" />
          </Link>
          <Link to="/login" className="flex items-center justify-center">
            <BsPerson className="text-black text-[22px] hover:text-beryl transition translate-y-[0.2px]" />
          </Link>
        </div>

        <search>
          <form className="group relative flex items-center">
            <TbSearch className="absolute left-4 text-gray-300 group-focus-within:text-black" />
            <input
              className="border  
              border-gray-300 
              focus:border-black 
              rounded-3xl 
              w-full lg:max-w-64 
              py-1.5 
              px-10 
              leading-none 
              text-black 
              text-base lg:text-sm 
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
          <Link className="hover:text-beryl transition" to="/newSales">
            NEW&SALES
          </Link>
          <Link className="hover:text-beryl transition" to="/shoes">
            SHOES
          </Link>
          <Link className="hover:text-beryl transition" to="/jewelry">
            JEWELRY
          </Link>
          <Link className="hover:text-beryl transition" to="/all">
            ALL
          </Link>
          <Link className="hover:text-beryl transition" to="/accessories">
            ACCESSORIES
          </Link>
          <Link className="hover:text-beryl transition" to="/women">
            CLOTHING
          </Link>
        </nav>
        <Link
          className="justify-self-end text-black text-[16px] hover:text-beryl transition"
          to="/admin"
        >
          ADMIN
        </Link>
      </div>
    </header>
  );
}
