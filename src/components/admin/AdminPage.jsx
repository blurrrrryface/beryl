import { useState } from "react";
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
  const [items, setItems] = useState(() => loadProducts());
  const [search, setSearch] = useState("");

  //add variant
  const handleAddVariant = (newVariant) => {
    setVariantsArray((prev) => [...prev, newVariant]);
  };

  //delete variant
  const handleDeleteVariant = (indexToDelete) => {
    const target = variantsArray[indexToDelete];
    target?.images?.forEach((file) => {
      if (file?.preview) URL.revokeObjectURL(file.preview);
    });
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

      variantsArray.forEach((variant) => {
        variant.images?.forEach((file) => {
          if (file?.preview) URL.revokeObjectURL(file.preview);
        });
      });
      setVariantsArray([]);
    } catch (error) {
      console.error("failed to save item" + error);
    }
  };

  const handleDeleteItem = (productId, variantId) => {
    deleteProductVariant(productId, variantId);
    setItems(loadProducts());
  };

  const normalizedSearch = search.trim().toLowerCase();
  const filteredItems = items.filter((item) => {
    if (!normalizedSearch) return true;
    return `${item.name} ${item.brand}`
      .toLowerCase()
      .includes(normalizedSearch);
  });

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
        <form
          className="group relative flex items-center"
          onSubmit={(e) => e.preventDefault()}
        >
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>
      </div>
      <ItemsList items={filteredItems} onDeleteItem={handleDeleteItem} />
    </main>
  );
}
