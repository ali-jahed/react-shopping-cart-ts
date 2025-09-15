import type { Product as ProductType } from "../Component/Product.types";
import { useContext } from "react";
import { CartContext } from "../Context/cartContext";

import plus from "../assets/2303130_add_create_new_plus_icon.svg";
import minus from "../assets/2303129_cancel_delete_minus_remove_icon.svg";
import clear from "../assets/8399345_trash_can_remove_bin_icon.svg";

type ProductProps = {
  p: ProductType;
};

const Product = ({ p }: ProductProps) => {
  const { addProduct, plusProduct, minusProduct, removeProduct, UserCart } =
    useContext(CartContext);

  const cartItem = UserCart.find((item) => item.id === p.id);

  return (
    <div
      className="wrapper"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "16rem",
        backgroundColor: "#f9f9f9",
        borderRadius: "1rem",
        padding: "1rem",
        boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform =
          "translateY(-5px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 10px 20px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 6px 15px rgba(0,0,0,0.15)";
      }}
    >
      {/* تصویر */}
      <div
        style={{
          width: "100%",
          height: "12rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1rem",
          overflow: "hidden",
        }}
      >
        <img
          src={p.image}
          alt={p.title}
          style={{
            maxHeight: "100%",
            maxWidth: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      {/* عنوان */}
      <h3
        className="name"
        style={{
          fontSize: "1rem",
          fontWeight: 600,
          textAlign: "center",
          marginBottom: "0.5rem",
          minHeight: "2.5rem",
        }}
      >
        {p.title.length > 30 ? p.title.slice(0, 30) + "..." : p.title}
      </h3>

      {/* جزئیات */}
      <div
        className="details"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          marginBottom: "1rem",
        }}
      >
        <span style={{ color: "green", fontWeight: "bold" }}>
          ${p.price.toFixed(2)}
        </span>
        <span style={{ color: "#f39c12" }}>
          {"★".repeat(Math.round(p.rating.rate))}
        </span>
      </div>

      {/* دکمه‌ها */}
      <div className="buttons" style={{ width: "100%" }}>
        {!cartItem ? (
          <button
            style={{
              width: "100%",
              padding: "0.6rem 0",
              backgroundColor: "#28a745",
              color: "white",
              fontWeight: "bold",
              border: "none",
              borderRadius: "0.8rem",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#218838")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#28a745")
            }
            onClick={() => addProduct(p.id)}
          >
            Add to cart
          </button>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <img
              src={plus}
              style={{ width: "1.5rem", cursor: "pointer" }}
              alt="plus"
              onClick={() => plusProduct(p.id)}
            />
            <span
              style={{
                fontWeight: "bold",
                minWidth: "1.5rem",
                textAlign: "center",
              }}
            >
              {cartItem.count}
            </span>
            {cartItem.count <= 1 ? (
              <img
                src={clear}
                style={{ width: "1.5rem", cursor: "pointer" }}
                alt="clear"
                onClick={() => removeProduct(p.id)}
              />
            ) : (
              <img
                src={minus}
                style={{ width: "1.5rem", cursor: "pointer" }}
                alt="minus"
                onClick={() => minusProduct(p.id)}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
