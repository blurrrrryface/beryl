import { Link, ScrollRestoration } from "react-router-dom";
import Footer from "../Footer";
import AdminPage from "./AdminPage";
export default function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex justify-center lg:justify-between items-center px-9">
        <p className="hidden lg:block text-[16px]">ADMIN PAGE</p>
        <Link className="flex text-[40px] mt-0 font-semibold " to="./">
          <div className="flex items-center">
            <img
              src="/beryl.png"
              className="object-cover h-14 w-10"
              alt="beryl"
            />
            <p>BERYL</p>
          </div>
        </Link>
        <Link
          to="/"
          className="hidden lg:block text-[16px] hover:text-beryl transition"
        >
          BACK TO SHOP
        </Link>
      </header>
      <main className="flex-1 flex flex-col">
        <div className="hidden lg:block">
          <AdminPage />
        </div>
        <div className="lg:hidden flex-1 flex flex-col items-center justify-center text-center px-4 py-16 gap-6">
          <h2 className="text-lg font-semibold mt-20 mb-6">
            Admin panel is desktop only
          </h2>
          <Link
            to="/"
            className="flex justify-center items-center h-11 w-full max-w-sm bg-black rounded-4xl text-white"
          >
            Home page
          </Link>
        </div>
        <ScrollRestoration></ScrollRestoration>
      </main>
      <Footer />
    </div>
  );
}
