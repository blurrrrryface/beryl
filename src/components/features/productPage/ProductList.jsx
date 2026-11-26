import ProductCard from "./ProductCard";

export default function ProductList({
  products = [],
  theme = "default",
  title,
  children,
}) {
  return (
    <section className="my-12 mx-9">
      {title && <h2 className="text-[40px] font-semibold">{title}</h2>}

      <div className="my-6 grid grid-cols-4 gap-6">
        {Array.isArray(products) &&
          products.map((item) => (
            <ProductCard key={item.product_id} product={item} theme={theme} />
          ))}
        {children}
      </div>
    </section>
  );
}
