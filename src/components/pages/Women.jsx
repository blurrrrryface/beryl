import BannerMainWomen from "../banners/BannerMainWomen";
import InfiniteMarquee from "../InfiniteMarquee";
import MiuMiuCollection from "../features/home/MiuMiuCollection";
import ProductList from "../features/productPage/ProductList";
import SportswearBanner from "../banners/SportswearBanner";
import LinkTile from "../features/home/LinkTile";
import ProductCard from "../features/productPage/ProductCard";
import { useState, useEffect } from "react";
import { getItemCards } from "../../api/catalog";

export default function Women() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // const fetchItem = async () => {
  //   setLoading(true);
  //   setError(null);

  //   try {
  //     const response = await fetch(`/api/v0.1.0/get_item_list`);

  //     if (!response.ok) {
  //       throw new Error(`http error: ${response.status}`);
  //     }

  //     const data = await response.json();
  //     console.log("received product: ", data);
  //     setProducts(data.item_card_slice ?? []);
  //   } catch (error) {
  //     console.error("item fetch failed", error);
  //     setError("Unable to fetch item");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchItem();
  // }, []);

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

  //const exploreButton = <button>EXPLORE MORE &rarr;</button>;
  return (
    <main>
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
            <img key={item} src={item.img_name} alt="New trends" />
          ))}
        </LinkTile>
      </ProductList>

      {/* <ProductList theme="default" products={products}></ProductList> */}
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
            <img key={item} src={item.img_name} alt="Men clothes" />
          ))}
        </LinkTile>

        {menWearLast && (
          <ProductCard product={menWearLast} theme="default"></ProductCard>
        )}
      </ProductList>

      {/* <ProductList theme="default" products={products}></ProductList> */}
      <MiuMiuCollection />
    </main>
  );
}
