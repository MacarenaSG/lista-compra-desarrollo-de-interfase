import { TagTypes } from "../../types";
import "./styles.css";

const Title = ({ text, tag = TagTypes.H1 }) => {
  const Tag = tag;

  return <Tag className="title">{text}</Tag>;
};

export default Title;