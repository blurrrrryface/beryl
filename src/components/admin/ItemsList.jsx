import { BsTrash } from "react-icons/bs";

export default function ItemsList({ items = [], onDeleteItem }) {
  //protection from errors if we got not an array
  const safeItems = Array.isArray(items) ? items : [];

  return (
    <table className="w-full overflow-x-auto text-center">
      <thead>
        <tr className=" bg-black text-white ">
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
            Size & Qty
          </th>
          <th scope="col" className="py-3 px-4">
            Color
          </th>
          <th scope="col" className="py-3 px-4">
            Sale
          </th>
          <th scope="col" className="py-3 px-4">
            Action
          </th>
        </tr>
      </thead>
      <tbody>
        {safeItems.length === 0 ? (
          <tr>
            <td colSpan={7} className="py-6 text-gray-300">
              No items found
            </td>
          </tr>
        ) : (
          safeItems.map((item) => (
            <tr key={`${item.product_id} - ${item.variant_id}`}>
              <td className="py-3 px-4 align-middle">
                {item.img_name ? (
                  <img
                    src={item.img_name}
                    alt={item.name}
                    className="w-20 h-29 object-cover "
                  ></img>
                ) : (
                  <div>No img</div>
                )}
              </td>
              <td className="py-3 px-4 align-middle">
                {item.brand} <span>/</span> {item.name}
              </td>
              <td className="py-3 px-4 align-middle">{item.category}</td>
              <td className="py-3 px-4 align-middle">{item.base_price}</td>
              <td className="py-3 px-4 align-middle">
                {item.size_to_quantity &&
                Object.keys(item.size_to_quantity).length > 0
                  ? Object.entries(item.size_to_quantity).map(([size, qty]) => (
                      <div key={size}>
                        {size.toUpperCase()}: {qty}
                      </div>
                    ))
                  : "N/A"}
              </td>
              <td className="py-3 px-4 align-middle">{item.color}</td>
              <td className="py-3 px-4 align-middle">
                {item.is_sale ? "Yes" : "No"}
              </td>
              <td className="py-3 px-4 align-middle">
                <button
                  type="button"
                  className="cursor-pointer hover:text-beryl transition"
                  onClick={() => onDeleteItem(item.product_id, item.variant_id)}
                >
                  <BsTrash />
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
