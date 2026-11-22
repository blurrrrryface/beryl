import { Link } from "react-router-dom";
import { BsChevronRight } from "react-icons/bs";

export default function LinkTile({ title, linkText, linkTo, children }) {
  return (
    <div className="h-82">
      <div className="w-full h-full px-6 py-6 border-2 border-gray-300 rounded-2xl hover:shadow-[0_0_30px_0px_rgba(47,177,141,0.9)] hover:border-white transition cursor-pointer">
        <h3 className="text-[40px] font-semibold mb-2">{title}</h3>
        <Link className="font-semibold flex items-center gap-2" to={linkTo}>
          {linkText}{" "}
          <span>
            {" "}
            <BsChevronRight />
          </span>
        </Link>
      </div>

      {children && (
        <div className="grid grid-cols-2 gap-6 h-60 mt-6">{children}</div>
      )}
    </div>
  );
}
