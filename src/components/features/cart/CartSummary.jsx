import { BsShieldCheck } from "react-icons/bs";

export default function CartSummary() {
  return (
    <article className="w-200 border border-gray-300 py-2 px-6 text-black ">
      <h1 className="font-semibold">OrderSummary</h1>
      <div className="w-full flex flex-col items-center mb-4 mt-2">
        <hr className="border-gray-300 w-101" />
      </div>

      <form className="group relative flex items-center justify-between gap-4">
        <input
          className="border  
                    border-gray-300 
                    focus:border-black 
                    rounded-3xl 
                    w-64 
                    py-1.5 
                    px-4 
                    leading-none 
                    text-black 
                    text-[14px] 
                    placeholder:text-gray-300 
                    outline-none 
                    focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] 
                    transition "
          type="text"
          id="discount voucher"
          name="discount voucher"
          placeholder="Discount voucher"
        />
        <button className="w-32 bg-black text-white hover:bg-beryl transition rounded-3xl py-1 ">
          Apply
        </button>
      </form>
      <div className="flex justify-between gap-6 my-10">
        <ul className="flex flex-col gap-6">
          <li>Sub Total</li>
          <li>Sales Tax</li>
          <li>Delivery</li>
          <li className="text-[20px] font-bold">Total</li>
        </ul>
        <ul className="font-semibold text-right flex flex-col gap-6">
          <li>1794.00 USD</li>
          <li>29.00 USD</li>
          <li>99.00 USD</li>
          <li className="text-[20px] font-bold">1922.00 USD</li>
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
        <hr className="border-gray-300 w-101" />
      </div>

      <button
        className="w-101 bg-black text-white hover:bg-beryl transition rounded-3xl py-2"
        type="submit"
      >
        Checkout now
      </button>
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
