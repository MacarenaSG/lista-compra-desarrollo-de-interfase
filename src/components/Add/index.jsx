import { useState } from "react";
import Title from "../Title";
import { TagTypes } from "../../types";
import "./styles.css";

const Add = ({ newProduct }) => {
  const [name, setName] = useState("");

  const handleChange = ({ target }) => {
    setName(target.value);
  };

  const handleClick = () => {
    newProduct({ name });
    setName("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleClick();
    }
  };

  return (
    <section className="add-container">
      <Title text="Añadir producto" tag={TagTypes.H3} />

      <section className="add-form">
        <input
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          type="text"
          value={name}
          placeholder="Escribe un producto..."
        />

        <button onClick={handleClick}>Añadir</button>
      </section>
    </section>
  );
};

export default Add;