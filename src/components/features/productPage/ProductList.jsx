import ProductCard from "./ProductCard";

export default function ProductList({
  products = [],
  theme = "default",
  title,
  children,
}) {
  return (
    <section className="my-8 lg:my-12 px-4 md:px-6 lg:px-9">
      {title && (
        <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold">
          {title}
        </h2>
      )}

      <div className="my-4 lg:my-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {Array.isArray(products) &&
          products.map((item) => (
            <ProductCard
              key={`${item.product_id} - ${item.variant_id}`}
              product={item}
              theme={theme}
            />
          ))}
        {children}
      </div>
    </section>
  );
}
