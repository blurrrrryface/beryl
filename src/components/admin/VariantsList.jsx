import { BsTrash } from "react-icons/bs";
export default function VariantsList({
  variants,
  onDeleteVariant,
  onPostItems,
}) {
  return (
    <div className="w-full">
      <div className=" bg-gray-100 border border-gray-300 pt-4">
        <h1 className="text-2xl font-semibold px-6 pb-3">Variants list</h1>
      </div>
      <table className="w-full overflow-x-auto text-center">
        <thead>
          <tr className="bg-black text-white ">
            <th scope="col" className="py-3 px-4 text-left">
              Img
            </th>
            <th scope="col " className="py-3 px-4">
              Brand/Name
            </th>
            <th scope="col" className="py-3 px-4">
              Category
            </th>
            <th scope="col" className="py-3 px-4">
              Price
            </th>
            <th scope="col" className="py-3 px-4">
              Color
            </th>
            <th scope="col" className="py-3 px-4">
              Sizes & Qty
            </th>
            <th scope="col" className="py-3 px-4">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {variants.map((item, index) => (
            <tr key={item.id}>
              <td className="py-3 px-4 align-middle">
                {item.images?.[0]?.preview ? (
                  <img
                    src={item.images[0].preview}
                    className="w-20 h-29 object-cover "
                  ></img>
                ) : (
                  <p>No Img</p>
                )}
              </td>
              <td className="py-3 px-4 align-middle">
                {item.brand} <span>/</span> {item.productName}
              </td>
              <td className="py-3 px-4 align-middle">{item.category}</td>
              <td className="py-3 px-4 align-middle">{item.basePrice}</td>
              <td className="py-3 px-4 align-middle">{item.color}</td>
              <td className="py-3 px-4 align-middle">
                {item.sizes && Object.keys(item.sizes).length > 0
                  ? Object.entries(item.sizes).map(([size, qty]) => (
                      <div key={size}>
                        {size.toUpperCase()}: {qty}
                      </div>
                    ))
                  : "N/A"}
              </td>
              <td className="py-3 px-4 align-middle">
                <button
                  type="button"
                  className="cursor-pointer hover: hover:text-beryl transition"
                  onClick={() => onDeleteVariant(index)}
                >
                  <BsTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="w-full flex justify-center my-12 ">
        <button
          className="h-11 w-100 cursor-pointer bg-black rounded-4xl text-white hover:bg-beryl transition"
          type="button"
          onClick={onPostItems}
        >
          Post Items
        </button>
      </div>
    </div>
  );
}
