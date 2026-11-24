import { createBrowserRouter, RouterProvider } from "react-router-dom";

import SignUp from "./components/pages/SignUp";
import Login from "./components/pages/Login";
import ProductCard from "./components/features/productPage/ProductCard";
import Women from "./components/pages/Women";
import Cart from "./components/pages/Cart";
import ProductPage from "./components/pages/ProductPage";
import AdminPage from "./components/admin/AdminPage";
import Layout from "./components/features/home/Layout";
import AdminLayout from "./components/admin/AdminLayout";
// import WomenMain from "./components/pages/WomenMain";
// import Men from "./components/pages/Men";
// import Kids from "./components/pages/Kids";
import NewSales from "./components/pages/NewSales";
// import Shoes from "./components/pages/Shoes";
// import Jewerly from "./components/pages/Jewerly";
// import All from "./components/pages/All";
// import Accessories from "./components/pages/Accessories";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Women />,
      },
      {
        path: "women",
        element: <NewSales key="womenMain" title="WOMEN" search="women" />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "productCart",
        element: <ProductCard />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "product/:productId/:variantId",
        element: <ProductPage />,
      },

      {
        path: "signUp",
        element: <SignUp />,
      },
      {
        path: "men",
        element: <NewSales key="men" title="MEN" search="men" />,
      },
      {
        path: "kids",
        element: <NewSales key="kids" title="KIDS" search="kids" />,
      },
      {
        path: "newSales",
        element: <NewSales key="sales" title="NEW&SALES" isSale={true} />,
      },
      {
        path: "shoes",
        element: <NewSales key="shoes" title="SHOES" search="shoes" />,
      },
      {
        path: "jewerly",
        element: <NewSales key="jewerly" title="JEWERLY" search="jewerly" />,
      },
      {
        path: "all",
        element: <NewSales key="all" title="ALL" />,
      },
      {
        path: "accessories",
        element: (
          <NewSales key="accesories" title="ACCESORIES" search="accesories" />
        ),
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        path: "./adminPage",
        element: <AdminPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
