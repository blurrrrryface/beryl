import { products } from "/data/products";
import { products as initialProducts } from "/data/products";

const STORAGE_KEY = "beryl_catalog_v1";

function normalixeImgPath(src) {
  if (!src) return "";
  if (
    src.startsWith("/") ||
    src.startsWith("data:") ||
    src.startsWith("http")
  ) {
    return src;
  }
  return "/" + src;
}

//load items func
export function loadProducts() {
  let list = initialProducts;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      list = JSON.parse(saved);
    }
  } catch {
    list = initialProducts;
  }

  return list.map((item) => ({
    ...item,
    img_name: normalixeImgPath(item.img_name),
    img_names: (item.img_names ?? []).map(normalixeImgPath),
  }));
}

function saveProducts(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getFinalPrice(product) {
  if (!product) return { finalPrice: 0, oldPrice: null, hasDiscount: false };

  const basePrice = Number(product.base_price) || 0;
  const discountPrice = Number(product.discount_price) || 0;
  const hasDiscount = Boolean(
    product.is_sale && discountPrice > 0 && discountPrice < basePrice,
  );

  return {
    finalPrice: hasDiscount ? discountPrice : basePrice,
    oldPrice: hasDiscount ? basePrice : null,
    hasDiscount,
  };
}

//get item cards func
export function getItemCards({
  category = "",
  search = "",
  color = "",
  isSale,
  sort = "",
  limit = products.length,
  offset = 0,
} = {}) {
  const products = loadProducts();
  const query = search.trim().toLowerCase();

  let result = products.filter((item) => {
    if (category && item.category.toLowerCase() !== category.toLowerCase()) {
      return false;
    }

    if (typeof isSale === "boolean" && item.is_sale !== isSale) {
      return false;
    }

    if (color && item.color.toLowerCase() !== color.toLowerCase()) {
      return false;
    }

    if (query) {
      const text =
        `${item.name} ${item.brand} ${item.category} ${item.description}`.toLowerCase();
      if (!text.includes(query)) return false;
    }

    return true;
  });

  if (sort === "priceLow") {
    result = [...result].sort(
      (a, b) => getFinalPrice(a).finalPrice - getFinalPrice(b).finalPrice,
    );
  } else if (sort === "priceHigh") {
    result = [...result].sort(
      (a, b) => getFinalPrice(b).finalPrice - getFinalPrice(a).finalPrice,
    );
  }

  const end = typeof limit === "number" ? offset + limit : result.length;

  return {
    items: result.slice(offset, end),
    total: result.length,
  };
}

//get 1 item func
export function getItem(productId, variantId = "1") {
  const products = loadProducts();

  const main_item = products.find(
    (p) =>
      p.product_id === String(productId) && p.variant_id === String(variantId),
  );

  if (!main_item) return null;

  const same_item = products
    .filter(
      (p) =>
        p.category === main_item.category &&
        p.product_id !== main_item.product_id,
    )
    .slice(0, 4);

  return {
    main_item,
    variant_of_items: [],
    same_item,
  };
}

//create item func
export function createProduct(variants) {
  const current = loadProducts();
  const productId = String(Date.now());

  const newItems = variants.map((v, index) => ({
    product_id: productId,
    variant_id: String(index + 1),
    name: v.productName,
    brand: v.brand,
    category: v.category,
    color: v.color,
    description: v.description,
    base_price: v.basePrice,
    discount_price: v.discountPrice,
    size_to_quantity: v.sizes,
    is_sale: v.isSale,
    img_name: v.images[0] ?? "",
    img_names: v.images,
  }));

  saveProducts([...newItems, ...current]);
  return newItems;
}

export function deleteProductVariant(productId, variantId) {
  const updated = loadProducts().filter(
    (p) =>
      !(
        p.product_id === String(productId) && p.variant_id === String(variantId)
      ),
  );
  saveProducts(updated);
}

export function resetCatalog() {
  localStorage.removeItem(STORAGE_KEY);
}
