import { Link, Outlet } from "react-router-dom";
import Footer from "../Footer";
import AdminPage from "./AdminPage";
export default function AdminLayout() {
  return (
    <div>
      <header className="flex justify-between items-center px-9">
        <p className="text-[16px]">ADMIN PAGE</p>
        <Link className="flex text-[40px] mt-0 font-semibold " to="./">
          <div className="flex items-center">
            <img
              src="public/beryl.png"
              className="object-cover h-14 w-10"
              alt="beryl"
            />
            <p>BERYL</p>
          </div>
        </Link>
        <Link to="/" className="text-[16px] hover:text-beryl transition">
          BACK TO SHOP
        </Link>
      </header>
      <main>
        <AdminPage />
      </main>
      <Footer />
    </div>
  );
}
