import { useEffect, useState } from "react";
import "./styles.css";

export default function LoadMore() {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [disableButton, setDisableButton] = useState(false);

  async function fetchPrioducts() {
    try {
      setLoading(true);
      const response = await fetch(
        `https://dummyjson.com/products?limit=20&skip=${
          count === 0 ? 0 : count * 20
        }`
      );
      const data = await response.json();

      if (data && data.products && data.products.length > 0) {
        setProducts((prevData) => {
          // Filter out products with duplicate ids
          const existingIds = new Set(prevData.map((p) => p.id));
          const newProducts = data.products.filter(
            (p) => !existingIds.has(p.id)
          );
          return [...prevData, ...newProducts];
        });
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPrioducts();
  }, [count]);

  useEffect(() => {
    if (products && products.length >= 100) {
      setDisableButton(true);
    }
  }, [products]);

  return (
    <div className="load-more-container">
      <div className="product-container">
        {products && products.length > 0 ? (
          products.map((item) => (
            <div className="product" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          ))
        ) : (
          <p>No Products Found</p>
        )}
        {loading && <p>Loading...</p>}
      </div>
      <div className="button-container">
        <button disabled={disableButton} onClick={() => setCount(count + 1)}>
          Load More Products
        </button>
        {disableButton && <p>All Products have been loaded</p>}
      </div>
    </div>
  );
}
