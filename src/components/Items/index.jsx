import "./styles.css";

const Items = ({ product, deleteProduct, toggleProduct }) => {
  return (
    <li className={product.bought ? "item item-bought" : "item"}>
      <label className="item-info">
        <input
          type="checkbox"
          checked={product.bought}
          onChange={() => toggleProduct(product.id)}
        />

        <span>{product.name}</span>
      </label>

      <button
        className="delete-button"
        onClick={() => deleteProduct(product.id)}
      >
        Eliminar
      </button>
    </li>
  );
};

export default Items;