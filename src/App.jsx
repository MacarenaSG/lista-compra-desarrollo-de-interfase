import { useState } from "react";
import Add from "./components/Add";
import List from "./components/List";
import Title from "./components/Title";
import { defaultProducts } from "./constants";
import { TagTypes } from "./types";
import "./App.css";

const App = () => {
  const [products, setProducts] = useState(defaultProducts);
  const [message, setMessage] = useState("");

  const addProduct = ({ name }) => {
  const cleanName = name.trim();

  if (cleanName === "") {
    setMessage("No puedes añadir un producto vacío.");
    return;
  }

  const formattedName =
    cleanName.charAt(0).toUpperCase() + cleanName.slice(1).toLowerCase();

  const productExists = products.some(
    (product) => product.name.toLowerCase() === formattedName.toLowerCase()
  );

  if (productExists) {
    setMessage("Este producto ya está en la lista.");
    return;
  }

  const newProduct = {
    id: Date.now(),
    name: formattedName,
    bought: false,
  };

  setProducts(products.concat(newProduct));
  setMessage("");
};

  const deleteProduct = (id) => {
    const newProducts = products.filter((product) => product.id !== id);
    setProducts(newProducts);
  };

  const toggleProduct = (id) => {
    const newProducts = products.map((product) =>
      product.id === id
        ? { ...product, bought: !product.bought }
        : product
    );

    setProducts(newProducts);
  };

  const clearList = () => {
    setProducts([]);
    setMessage("");
  };

  return (
    <main className="app-container">
      <section className="shopping-card">
        <Title text="Lista de la compra" tag={TagTypes.H1} />
        
        <Add newProduct={addProduct} />

        {message && <p className="message">{message}</p>}

        <List
          products={products}
          deleteProduct={deleteProduct}
          toggleProduct={toggleProduct}
          clearList={clearList}
        />
      </section>
    </main>
  );
};

export default App;