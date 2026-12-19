import BannerMainWomen from "../banners/BannerMainWomen";
import InfiniteMarquee from "../InfiniteMarquee";
import MiuMiuCollection from "../features/home/MiuMiuCollection";
import ProductList from "../features/productPage/ProductList";
import SportswearBanner from "../banners/SportswearBanner";
import LinkTile from "../features/home/LinkTile";
import ProductCard from "../features/productPage/ProductCard";
import { getItemCards } from "../../api/catalog";

export default function Women() {
  const { items: newTrendsItems } = getItemCards({
    category: "Women",
    limit: 3,
  });

  const { items: menItems } = getItemCards({
    category: "Men",
    limit: 3,
  });

  const menWearFirstTwo = menItems.slice(0, 2);
  const menWearLast = menItems[2];
  return (
    <div>
      <BannerMainWomen />
      <InfiniteMarquee />

      <ProductList
        title="NEW TRENDS 2026"
        theme="default"
        products={newTrendsItems}
      >
        <LinkTile
          className="h-100 border border-gray-300"
          title="SHOW ALL NEW TRENDS"
          linkText="SHOP NOW"
          linkTo="newSales"
        >
          {newTrendsItems.slice(0, 2).map((item) => (
            <img
              key={`${item.product_id}-${item.variant_id}`}
              src={item.img_name}
              alt="New trends"
              className="w-full h-full min-h-0 object-cover object-top"
            />
          ))}
        </LinkTile>
      </ProductList>
      <SportswearBanner />

      <ProductList title="MEN WEAR">
        {menWearFirstTwo.map((item) => (
          <ProductCard
            key={`${item.product_id}-${item.variant_id}`}
            product={item}
            theme="default"
          ></ProductCard>
        ))}

        <LinkTile title="SHOW ALL MEN CLOTHES" linkText="SHOP NOW" linkTo="men">
          {menWearFirstTwo.slice(0, 2).map((item) => (
            <img
              key={`${item.product_id}-${item.variant_id}`}
              src={item.img_name}
              alt="Men clothes"
              className="w-full h-full min-h-0 object-cover object-top"
            />
          ))}
        </LinkTile>

        {menWearLast && (
          <ProductCard product={menWearLast} theme="default"></ProductCard>
        )}
      </ProductList>
      <MiuMiuCollection />
    </div>
  );
}
