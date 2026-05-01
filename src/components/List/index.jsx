import Items from "../Items";
import Title from "../Title";
import { TagTypes } from "../../types";
import "./styles.css";

const List = ({ products, deleteProduct, toggleProduct, clearList }) => {
  const boughtProducts = products.filter((product) => product.bought).length;

  return (
    <section className="list-container">
      <Title text="Productos" tag={TagTypes.H3} />

      <p className="counter">
        Total de productos: <strong>{products.length}</strong> | Comprados:{" "}
        <strong>{boughtProducts}</strong>
      </p>

      {products.length === 0 ? (
        <p className="empty-list">La lista está vacía.</p>
      ) : (
        <ul className="products-list">
          {products.map((product) => (
            <Items
              key={product.id}
              product={product}
              deleteProduct={deleteProduct}
              toggleProduct={toggleProduct}
            />
          ))}
        </ul>
      )}

      {products.length > 0 && (
        <button className="clear-button" onClick={clearList}>
          Vaciar lista
        </button>
      )}
    </section>
  );
};

export default List;