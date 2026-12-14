import { BsShieldCheck } from "react-icons/bs";
import { useCart } from "../../../context/CartContext";
import { useState } from "react";

export default function CartSummary() {
  const {
    subTotal,
    salesTax,
    deliveryFee,
    total,
    applyPromoCode,
    clearCart,
    items,
    discountAmount,
    promoCode,
  } = useCart();
  const [discountVoucher, setDiscountVoucher] = useState("");
  const [promoMessage, setPromoMessage] = useState("");
  const [isConfirmed, setisConfirmed] = useState(false);

  return (
    <article className="w-full lg:w-96 shrink-0 md:border md:border-gray-300 p-5 sm:p-6 lg:sticky lg:top-6 text-black ">
      <h1 className="font-bold mt-1">Order Summary</h1>
      <div className="w-full flex flex-col items-center mb-4 mt-2">
        <hr className="border-gray-300 w-full px-6" />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const res = applyPromoCode(discountVoucher);
          setPromoMessage(res.message);
        }}
        className="group relative flex items-center justify-between gap-2 sm:gap-3 lg:gap-4"
      >
        <input
          className="border  
                    border-gray-300 
                    focus:border-black 
                    rounded-3xl 
                    w-full
                    min-w-0
                    flex-1
                    py-2 
                    px-4 
                    leading-none 
                    text-black 
                    text-[14px] 
                    placeholder:text-gray-300 
                    outline-none 
                    focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] 
                    transition "
          type="text"
          id="discountVoucher"
          name="discountVoucher"
          value={discountVoucher}
          onChange={(e) => setDiscountVoucher(e.target.value)}
          placeholder="Discount voucher"
        />
        <button
          className="w-32 border text-black font-semibold hover:bg-beryl hover:border-beryl hover:text-white transition rounded-3xl shrink-0 px-5 py-1.5 cursor-pointer"
          type="submit"
        >
          Apply
        </button>
      </form>
      {promoMessage && <p className="mt-2">{promoMessage}</p>}
      <p className="mt-1.5 text-sm text-gray-300">
        Demo codes: BERYL10, BERYL20, BERYL30
      </p>

      <ul className="flex flex-col w-full my-10 lg:my-8 gap-6">
        <li className="flex justify-between items-center">
          Sub Total
          <span>{subTotal.toFixed(2)} USD</span>
        </li>

        <li className="flex justify-between items-center">
          Sales Tax
          <span>{salesTax.toFixed(2)} USD</span>
        </li>

        <li className="flex justify-between items-center">
          Delivery
          {deliveryFee === 0 && items.length !== 0 ? (
            <span>Free</span>
          ) : (
            <span>{deliveryFee.toFixed(2)} USD</span>
          )}
        </li>
        {discountAmount > 0 && (
          <li className="flex justify-between items-center">
            Discount ({promoCode})<span>-{discountAmount.toFixed(2)}USD</span>
          </li>
        )}
        <li className="text-[20px] font-bold flex justify-between items-center">
          Total
          <span className="text-[20px] font-bold">{total.toFixed(2)} USD</span>
        </li>
      </ul>

      <div className="flex items-center gap-2">
        <BsShieldCheck className="text-2xl" />
        <p className="text-[14px]">
          <a href="" className="text-beryl font-semibold">
            Read the details
          </a>
        </p>
      </div>
      <div className="w-full flex flex-col items-center my-4">
        <hr className="border-gray-300 w-full" />
      </div>

      <button
        className="w-full bg-black text-white enabled:hover:bg-beryl transition rounded-3xl py-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        type="button"
        onClick={() => {
          clearCart();
          setisConfirmed(true);
        }}
        disabled={items.length === 0}
      >
        Checkout now
      </button>
      {isConfirmed && <h3>Confirmed</h3>}
      <p className="text-[14px] my-2">
        By clicking on the button, you consent to the processing of personal
        data and agree to{" "}
        <a href="" className="text-beryl font-semibold">
          Privacy Policy.
        </a>
      </p>
    </article>
  );
}
