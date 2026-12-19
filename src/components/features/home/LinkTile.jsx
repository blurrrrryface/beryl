import { Link } from "react-router-dom";
import { BsChevronRight } from "react-icons/bs";

export default function LinkTile({ title, linkText, linkTo, children }) {
  return (
    <div className="flex flex-col h-full gap-6">
      <Link
        className="flex-1 flex flex-col justify-between p-4 lg:p-6 border-2 border-gray-300 font-semibold items-start gap-2 hover:shadow-[0_0_30px_0px_rgba(47,177,141,0.9)] hover:border-white transition cursor-pointer rounded-2xl lg:rounded-[20px]"
        to={linkTo}
      >
        <h3 className="text-2xl sm:text-4xl lg:text-[40px] font-semibold mb-2">
          {title}
        </h3>
        <span className="flex items-center gap-2">
          {linkText}
          <BsChevronRight />
        </span>
      </Link>

      {children && (
        <div className="hidden lg:grid lg:grid-cols-2 lg:grid-rows-1 lg:gap-6 lg:h-60">
          {children}
        </div>
      )}
    </div>
  );
}
