import { BsShieldCheck } from "react-icons/bs";
import { useCart } from "../../../context/CartContext";
import { useState } from "react";

export default function CartSummary() {
  const {
    subTotal,
    promoCode,
    salesTax,
    deliveryFee,
    total,
    applyPromoCode,
    clearCart,
    items,
  } = useCart();
  const [discountVoucher, setDiscountVoucher] = useState("");
  const [promoMessage, setPromoMessage] = useState("");
  const [isConfirmed, setisConfirmed] = useState(false);

  return (
    <article className="w-200 border border-gray-300 py-2 px-6 text-black ">
      <h1 className="font-bold mt-1">OrderSummary</h1>
      <div className="w-full flex flex-col items-center mb-4 mt-2">
        <hr className="border-gray-300 w-full px-6" />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const res = applyPromoCode(discountVoucher);
          setPromoMessage(res.message);
        }}
        className="group relative flex items-center justify-between gap-4"
      >
        <input
          className="border  
                    border-gray-300 
                    focus:border-black 
                    rounded-3xl 
                    w-full
                    py-1.5 
                    px-6 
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
          className="w-32 bg-black text-white hover:bg-beryl transition rounded-3xl py-1 cursor-pointer"
          type="submit"
        >
          Apply
        </button>
      </form>
      {promoMessage && <p className="mt-2">{promoMessage}</p>}
      <div className="flex justify-between gap-6 my-10">
        <ul className="flex flex-col gap-6">
          <li>Sub Total</li>
          <li>Sales Tax</li>
          <li>Delivery</li>
          <li className="text-[20px] font-bold">Total</li>
        </ul>
        <ul className="font-semibold text-right flex flex-col gap-6">
          <li>{subTotal.toFixed(2)} USD</li>
          <li>{salesTax.toFixed(2)} USD</li>
          {deliveryFee === 0 && items.length !== 0 ? (
            <li>Free</li>
          ) : (
            <li>{deliveryFee.toFixed(2)} USD</li>
          )}
          <li className="text-[20px] font-bold">{total.toFixed(2)} USD</li>
        </ul>
      </div>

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
        className="w-full bg-black text-white hover:bg-beryl transition rounded-3xl py-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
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
