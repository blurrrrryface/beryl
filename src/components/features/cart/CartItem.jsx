import { BsTrash } from "react-icons/bs";

export default function CartItem({ item, onRemove }) {
  return (
    <article className="w-full">
      <div className="w-full flex items-center">
        <hr className="border-gray-300 w-230" />
      </div>
      <div className=" my-4 flex justify-between gap-5 items-center">
        <div className="flex justify-between gap-6 items-center">
          <img
            src={item.img_name}
            alt={item.name}
            className="w-35 h-35 object-cover rounded-[20px]"
          ></img>
          <div className="">
            <h3 className="text-[20px] font-semibold">{item.name}</h3>
            <p>Color: {item.color}</p>
            <p>Size: {item.size}</p>
          </div>
        </div>

        <div></div>
        <p className="font-semibold">{item.unitPrice}</p>
        <BsTrash
          onClick={() => onRemove(item.cartKey)}
          className="text-[20px] hover:text-beryl transition cursor-pointer"
        />
      </div>
    </article>
  );
}
