import { useContext } from "react";
import { CartContext } from "../Context/cartContext";
import Product from "./Product";

const ProductList = () => {
  const { shop } = useContext(CartContext);

  return (
    <div
      className="container"
      style={{
        display: "flex",
        flexWrap: "wrap",
        marginTop: "3rem",
        gap: "1rem",
        justifyContent: "center",
      }}
    >
      {shop?.length > 0 ? (
        shop.map((p) => <Product key={p.id} p={p} />)
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default ProductList;
