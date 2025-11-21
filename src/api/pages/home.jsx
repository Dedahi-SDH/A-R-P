import { useEffect, useState } from "react";
import ProductItem from "../../component/ProductItem";
import Header from "../../component/Header";

function Home({ loggedIn }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (loggedIn) {
      fetch("https://dummyjson.com/products")
        .then((res) => (res.ok ? res.json() : Promise.reject("Error..")))
        .then((data) => {
          setProducts(data.products);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [loggedIn]);
  if (!loggedIn) return <p>Veuillez vous connctez!</p>;
  if (loading) return <p>Chargement..</p>;
  if (error) return <p>Erreur: {error}</p>;
  return (
    <ul>
      <Header />
      {products.map((product) => (
        <ProductItem
          key={product.id}
          title={product.title}
          price={product.price}
        />
      ))}
    </ul>
  );
}
export default Home;
