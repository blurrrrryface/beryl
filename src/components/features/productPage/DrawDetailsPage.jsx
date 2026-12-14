import { useState } from "react";
import { BsXLg, BsChevronRight } from "react-icons/bs";
export default function DrawDetailsPage({ product }) {
  const [isOpen, setIsOpen] = useState(false);
  if (!product) return null;
  const sizes = Object.entries(product.size_to_quantity ?? {})
    .filter(([, qty]) => qty > 0)
    .map(([size]) => size.toUpperCase())
    .join(", ");
  return (
    <div className="text-black">
      <button
        onClick={() => setIsOpen(true)}
        className="w-full flex justify-between cursor-pointer"
      >
        PRODUCT DETAILS
        <BsChevronRight className="text-gray-300" />
      </button>
      <div
        className={`fixed inset-0 z-50 transition-opacity ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <div
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/40 transition-opacity"
        ></div>
        <aside
          className={`absolute top-0 right-0 h-full w-full max-w-md bg-white p-5 sm:p-8 shadow-2xl overflow-y-auto transition-transform ease-in-out
                ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="text-[14px]">
            <div className="flex justify-between mb-4">
              <h1>PRODUCT DETAILS</h1>
              <button onClick={() => setIsOpen(false)}>
                <BsXLg className="w-5 h-5 text-gray-400 cursor-pointer hover:text-black" />
              </button>
            </div>

            <hr className="border border-gray-300 w-full mb-10" />

            <h2 className="font-semibold">
              {product.brand} — {product.name}
            </h2>

            <p className="my-4">
              {product.description || "No description available."}
            </p>

            <ul className="list-disc pl-5 space-y-1.5">
              <li>Category: {product.category}</li>
              <li>Color: {product.color}</li>
              <li>Available sizes: {sizes || "No sizes available."}</li>
            </ul>
            <p className="my-4">
              Product ID: {product.product_id}-{product.variant_id}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
