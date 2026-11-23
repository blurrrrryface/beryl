import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
// import { BsImage } from "react-icons/bs";
// import { BsTrash } from "react-icons/bs";
import { TbSearch } from "react-icons/tb";
import ItemsList from "./ItemsList";
import ItemData from "./ItemData";
import VariantsList from "./VariantsList";
import {
  loadProducts,
  deleteProductVariant,
  createProduct,
} from "/src/api/catalog.js";

function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminPage() {
  const [variantsArray, setVariantsArray] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [items, setItems] = useState(() => loadProducts());

  // const fetchItems = async () => {
  //   try {
  //     const res = await fetch("/api/v0.1.0/get_item_list");
  //     const data = await res.json();
  //     setItems(data.item_card_slice || []);
  //   } catch (error) {
  //     console.error("error getting items");
  //   }
  // };

  // useEffect(() => {
  //   fetchItems();
  // }, []);

  //add variant
  const handleAddVariant = (newVariant) => {
    setVariantsArray((prev) => [...prev, newVariant]);
  };

  //delete variant
  const handleDeleteVariant = (indexToDelete) => {
    setVariantsArray((prev) =>
      prev.filter((_, index) => index !== indexToDelete),
    );
  };

  const handlePostItems = async () => {
    if (variantsArray.length === 0) {
      return;
    }

    try {
      const preparedVariants = await Promise.all(
        variantsArray.map(async (variant) => ({
          ...variant,
          images: await Promise.all(
            (variant.images ?? []).map((file) =>
              typeof file === "string" ? file : fileToDataURL(file),
            ),
          ),
        })),
      );
      createProduct(preparedVariants);
      setItems(loadProducts());
      setVariantsArray([]);
    } catch (error) {
      console.error("failed to save item" + error);
    }
  };

  const handleDeleteItem = (productId, variantId) => {
    deleteProductVariant(productId, variantId);
    setItems(loadProducts());
  };

  // const handlePostItems = async () => {
  //   const submitData = new FormData();

  //   const dataArray = variantsArray.map((variant, index) => {
  //     const { images, id, ...rest } = variant;

  //     return {
  //       ...rest,
  //       id: index + 1,
  //     };
  //   });

  //   submitData.append("data", JSON.stringify(dataArray));

  //   // images.forEach((file) => {
  //   //   submitData.append("photos_1", file);
  //   // });

  //   variantsArray.forEach((variant, index) => {
  //     if (variant.images && variant.images.length > 0) {
  //       variant.images.forEach((file) => {
  //         const photoKey = `photos_${index + 1}`;
  //         submitData.append(photoKey, file);
  //       });
  //     }
  //   });

  //   for (let [key, value] of submitData.entries()) {
  //     console.log(`FormData ключ: ${key}`, value);
  //   }
  //   try {
  //     const response = await fetch("/api/v0.1.0/create_item", {
  //       method: "POST",
  //       body: submitData,
  //     });

  //     if (!response.ok) {
  //       throw new Error("Network error");
  //     }
  //     const result = await response.json();
  //     console.log(result);
  //     await fetchItems();

  //     setVariantsArray([]);
  //   } catch (error) {
  //     console.error("[ERROR]", error);
  //     setError("Failed to save the item. Try again.");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  return (
    <main className="px-9 w-full text-black">
      <ItemData onSaveVariant={handleAddVariant} />

      <VariantsList
        variants={variantsArray}
        onDeleteVariant={handleDeleteVariant}
        onPostItems={handlePostItems}
      />
      <div className="w-full bg-gray-100 border border-gray-300 pt-4">
        <h1 className="text-2xl font-semibold px-6 pb-3">Items List</h1>
      </div>
      <div className="flex justify-center my-6">
        <form className="group relative flex items-center">
          <TbSearch className="absolute left-4 text-gray-300 group-focus-within:text-black" />
          <input
            className="border  
                     border-gray-300 
                     focus:border-black 
                     rounded-3xl 
                     w-150
                     py-1.5 
                     px-10 
                     leading-none 
                     text-black 
                     text-[14px] 
                     placeholder:text-gray-300 
                     outline-none 
                     focus:shadow-[0_0_10px_0px_rgba(47,177,141,0.9)] 
                     transition "
            type="search"
            id="search"
            name="search"
            placeholder="Search by Brand or Name"
          />
        </form>
      </div>
      <ItemsList items={items} onDeleteItem={handleDeleteItem} />
    </main>
  );
}
