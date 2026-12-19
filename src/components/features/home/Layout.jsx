import Header from "../../Header";
import Footer from "../../Footer.jsx";
import { Outlet, ScrollRestoration } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col text-black">
      <Header />
      <main className="flex-1 flex flex-col">
        <ScrollRestoration></ScrollRestoration>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
