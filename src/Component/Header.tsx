import { useContext } from "react";
import basket from "../assets/8679200_shopping_cart_ecommerce_icon.svg";
import { CartContext } from "../Context/cartContext";

type HeaderProps = {
  modalHandler: () => void;
};

const Header = ({ modalHandler }: HeaderProps) => {
  const cart = useContext(CartContext);

  return (
    <div
      style={{
        height: "5rem",
        backgroundColor: "green",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 2rem",
      }}
    >
      <h1>shop-typescript</h1>
      <div
        className="basket-counter"
        style={{ position: "relative", cursor: "pointer" }}
        onClick={modalHandler}
      >
        <span
          className="count"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            height: "1.5rem",
            width: "1.5rem",
            borderRadius: "50%",
            color: "white",
            backgroundColor: "red",
            fontSize: "0.75rem",
            fontWeight: "bold",
            position: "absolute",
            top: "-1rem",
            right: "-1rem",
          }}
        >
          {cart.UserCart ? cart.UserCart.length : 0}
        </span>

        <img
          src={basket}
          alt="basket"
          style={{ height: "2rem", width: "auto" }}
        />
      </div>
    </div>
  );
};

export default Header;
