import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import SignUp from "./components/pages/SignUp";
import Login from "./components/pages/Login";
import Women from "./components/pages/Women";
import Cart from "./components/pages/Cart";
import ProductPage from "./components/pages/ProductPage";
import AdminPage from "./components/admin/AdminPage";
import Layout from "./components/features/home/Layout";
import AdminLayout from "./components/admin/AdminLayout";
import NewSales from "./components/pages/NewSales";
import NotFound from "./components/pages/NotFound";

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
        element: <NewSales key="womenMain" title="WOMEN" category="women" />,
      },
      {
        path: "login",
        element: <Login />,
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
        element: <NewSales key="men" title="MEN" category="men" />,
      },
      {
        path: "kids",
        element: <NewSales key="kids" title="KIDS" category="kids" />,
      },
      {
        path: "newSales",
        element: <NewSales key="sales" title="NEW&SALES" isSale={true} />,
      },
      {
        path: "shoes",
        element: <NewSales key="shoes" title="SHOES" category="shoes" />,
      },
      {
        path: "jewelry",
        element: <NewSales key="jewelry" title="JEWELRY" category="jewelry" />,
      },
      {
        path: "all",
        element: <NewSales key="all" title="ALL" />,
      },
      {
        path: "accessories",
        element: (
          <NewSales
            key="accessories"
            title="ACCESSORIES"
            category="accessories"
          />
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
  {
    path: "*",
    element: <NotFound />,
  },
]);

function App() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}

export default App;
