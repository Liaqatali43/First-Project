import style from "./TodoItems.module.css";
import { FaTrash } from "react-icons/fa";

const TodoItems = ({ items, handleDelete, index }) => {
  return (
    <div className={style.container}>
      {items.map((item) => {
        return (
          <li className={style.lists}>
            <p key={index}>{item}</p>
            <div className={style.deletCon} key={index}>
              <FaTrash
                size={19}
                className={style.deleteBtn}
                onClick={() => handleDelete(item)}
                key={index}
              />
            </div>
          </li>
        );
      })}
    </div>
  );
};

export default TodoItems;
