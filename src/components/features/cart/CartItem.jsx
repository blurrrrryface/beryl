import { BsTrash } from "react-icons/bs";

export default function CartItem() {
  return (
    <article className="w-full">
      <div className="w-full flex items-center">
        <hr className="border-gray-300 w-230" />
      </div>
      <div className=" my-4 flex justify-between gap-5 items-center">
        <div className="flex justify-between gap-6 items-center">
          <img
            src="/reebok.png"
            alt="reebok"
            className="w-35 h-35 object-cover rounded-[20px]"
          ></img>
          <div className="">
            <h1 className="text-[20px] font-semibold">
              Reebok Zig Kinetika II
            </h1>
            <p>Color: Collegiate Green</p>
            <p>Size:</p>
          </div>
        </div>

        <div></div>
        <p className="font-semibold">$798</p>
        <BsTrash className="text-[20px] hover:text-beryl transition" />
      </div>
    </article>
  );
}
