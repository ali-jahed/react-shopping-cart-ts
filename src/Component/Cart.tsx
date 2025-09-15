import React, { useContext } from "react";
import ReactDOM from "react-dom";
import { CartContext } from "../Context/cartContext";
import Product from "./Product";
import clear from "../assets/8399345_trash_can_remove_bin_icon.svg"

type CartProps = {
  modalHandler: () => void;
};

const Cart = ({ modalHandler }: CartProps) => {
  const { UserCart,removeAll } = useContext(CartContext);

  // محاسبه تعداد کل محصولات
  const totalItems = UserCart.reduce((sum, item) => sum + item.count, 0);

  // محاسبه مجموع قیمت
  const totalPrice = UserCart.reduce((sum, item) => sum + item.price * item.count, 0);

  return ReactDOM.createPortal(
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={modalHandler}
    >
      <div
        style={{
          width: "90%",
          maxWidth: "1000px",
          maxHeight: "80%",
          background: "white",
          borderRadius: "1rem",
          padding: "2rem",
          overflowY: "auto",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* دکمه بستن */}
        <button
          onClick={modalHandler}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            background: "transparent",
            border: "none",
            fontSize: "1.2rem",
            cursor: "pointer",
          }}
        >
          ✖
        </button>

        <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          Your Cart
        </h2>

        <div
          className="cart-products"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "center",
          }}
        >
          {UserCart?.length > 0 ? (
            UserCart.map((p) => <Product key={p.id} p={p} />)
          ) : (
            <p style={{ textAlign: "center", width: "100%" }}>Your cart is empty</p>
          )}
        </div>

        {/* Summary */}
        {UserCart.length > 0 && (
  <div
    style={{
      marginTop: "2rem",
      paddingTop: "1rem",
      borderTop: "1px solid #ccc",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontWeight: "bold",
      fontSize: "1.1rem",
      flexWrap: "wrap",
      gap: "1rem",
    }}
  >
    <span>Total Items: {totalItems}</span>
    <span>Total Price: ${totalPrice.toFixed(2)}</span>
    <button
      onClick={removeAll}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.5rem 1rem",
        backgroundColor: "#ff4d4f",
        color: "white",
        border: "none",
        borderRadius: "0.5rem",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      <img src={clear} alt="clear all" style={{ width: "1rem", height: "1rem" }} />
      Clear All
    </button>
  </div>
)}
      </div>
    </div>,
    document.getElementById("modals_root")!
  );
};

export default Cart;
