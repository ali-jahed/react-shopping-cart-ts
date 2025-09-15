import Header from "./Component/Header";
import Footer from "./Component/Footer";
import ProductList from "./Component/ProductList";
import { useState } from "react";
import Cart from "./Component/Cart";

function App() {
  const [showModal, setShowModal] = useState(false);

  const modalHandler = () => {
    setShowModal(!showModal);
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Modal */}
      {showModal && (
        <Cart modalHandler={modalHandler} />
      )}

      {/* Main Layout */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
        }}
      >
        <Header modalHandler={modalHandler} />

        <main
          style={{
            flex: 1,
            overflowY: "auto", // اسکرول برای محصولات
            padding: "2rem",
            backgroundColor: "#f5f5f5",
          }}
        >
          <ProductList />
        </main>

        <Footer

        />
      </div>
    </div>
  );
}

export default App;
