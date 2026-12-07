import { useState } from "react";
import { BsXLg, BsChevronRight } from "react-icons/bs";
export default function DrawDetailsPage() {
  const [isOpen, setIsOpen] = useState(false);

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
              Mango ITALIA Strappy Sandals in Purple
            </h2>

            <p className="my-4">
              The Mango ITALIA Sandals are crafted from premium materials in a
              rich, vibrant purple hue. An elegant ankle strap beautifully
              accentuates the silhouette, while the statement color perfectly
              coordinates with the Mango summer collection for effortless
              monochromatic or color-blocked styling.
            </p>

            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Vibrant purple hue adds a bold, sophisticated pop of color to
                both day and evening outfits
              </li>
              <li>
                Mid-height block heel balances elevated elegance with all-day
                comfort and stability
              </li>
              <li>
                Adjustable ankle strap ensures a secure fit and additional
                support with every step
              </li>
              <li>Model is 5'11" and wearing size 7 (EU 38)</li>
            </ul>
            <h2 className="mt-10 mb-4 font-semibold">FABRIC & CARE:</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Upper: 100% genuine suede leather / Sole: 100% polyurethane
              </li>
              <li>Made in: Portugal</li>
            </ul>
            <p className="my-4">Product ID: M009IT-V2026</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
