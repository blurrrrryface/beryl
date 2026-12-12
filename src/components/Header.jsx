import { Link, useNavigate } from "react-router-dom";
import { BsCart2, BsHeart, BsPerson } from "react-icons/bs";
import { TbSearch } from "react-icons/tb";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";

export default function Header() {
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const navigate = useNavigate();
  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/all?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/all");
    }
    setIsOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <header className="w-full px-4 md:px-6 lg:px-9 pb-4">
      <div className=" items-center w-full hidden lg:grid lg:grid-cols-[1fr_auto_1fr]">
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
          <form
            className="group relative flex items-center"
            onSubmit={handleSearch}
          >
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
              value={query}
              onChange={(e) => setQuery(e.target.value)}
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

      <div className="lg:hidden flex items-center justify-between gap-2 pt-2">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            className="lg:hidden relative z-70 flex flex-col justify-center gap-1 w-8 h-8"
          >
            <span
              className={`h-0.5 w-6 bg-black transition-all duration-300 ${isOpen ? "rotate-45 translate-y-1.5" : ""}`}
            ></span>
            <span
              className={`h-0.5 w-6 bg-black transition-all duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}
            ></span>
            <span
              className={`h-0.5 w-6 bg-black transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
            ></span>
          </button>

          <Link
            className="flex justify-center text-2xl mt-0 font-semibold text-black lg:hidden"
            to="/"
          >
            <div className="flex items-center">
              <img
                src="/beryl.png"
                className="object-cover h-9 w-7"
                alt="beryl"
              />
              <p>BERYL</p>
            </div>
          </Link>
        </div>

        <div className="flex items-center justify-end gap-5">
          <div className="h-6 w-px bg-gray-200"></div>
          <Link
            className="relative flex items-center justify-center"
            to="/cart"
            onClick={() => setIsOpen(false)}
          >
            <BsCart2 className="text-black text-[18px] hover:text-beryl transition translate-y-[-0.8px]" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-800 text-white text-[12px] rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            to="/women"
            className="flex items-center justify-center"
          >
            <BsHeart className="text-black text-[16px]  stroke-[0.2px] hover:text-beryl transition" />
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            to="/login"
            className="flex items-center justify-center"
          >
            <BsPerson className="text-black text-[20px] hover:text-beryl transition" />
          </Link>
        </div>
      </div>

      <search className="block lg:hidden">
        <form
          className="group relative flex items-center w-full mt-4"
          onSubmit={handleSearch}
        >
          <TbSearch className="absolute left-4 text-gray-300 group-focus-within:text-black" />
          <input
            className="border  
              border-gray-300 
              focus:border-black 
              rounded-3xl 
              w-full
              h-8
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
            id="search-mobile"
            name="search"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
      </search>

      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      ></div>

      <aside
        className={`fixed top-0 left-0 h-dvh overflow-y-auto z-50 w-64 bg-white shadow-lg  transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <nav className="flex flex-col gap-3 text-xl font-medium pt-16 pb-6 px-5">
          <Link
            onClick={() => setIsOpen(false)}
            className=" text-black hover:text-beryl focus:text-beryl transition"
            to="/women"
          >
            WOMEN
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            className=" text-black hover:text-beryl active:text-beryl transition"
            to="/men"
          >
            MEN
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            className=" text-black hover:text-beryl active:text-beryl transition"
            to="/kids"
          >
            KIDS
          </Link>
        </nav>

        <hr className="border-gray-200 border" />

        <nav className="flex flex-col justify-center gap-3 text-black text-[16px] pt-4 pb-6 px-5">
          <Link
            onClick={() => setIsOpen(false)}
            className="hover:text-beryl transition"
            to="/newSales"
          >
            NEW&SALES
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            className="hover:text-beryl transition"
            to="/shoes"
          >
            SHOES
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            className="hover:text-beryl transition"
            to="/jewelry"
          >
            JEWELRY
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            className="hover:text-beryl transition"
            to="/all"
          >
            ALL
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            className="hover:text-beryl transition"
            to="/accessories"
          >
            ACCESSORIES
          </Link>
          <Link
            onClick={() => setIsOpen(false)}
            className="hover:text-beryl transition"
            to="/women"
          >
            CLOTHING
          </Link>
        </nav>

        <hr className="border-gray-200 border" />
        <Link
          onClick={() => setIsOpen(false)}
          className="text-black hover:text-beryl transition px-5 py-4 block"
          to="/admin"
        >
          ADMIN
        </Link>
      </aside>
    </header>
  );
}
