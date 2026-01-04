import { useState } from "react";
import style from "./AddTodo.module.css";

const AddTodo = ({ items }) => {
  const [addItem, setIteme] = useState("");

  const handleAddItem = () => {
    if (addItem.trim() === "") {
      return;
    }
    items(addItem);
    setIteme("");
  };

  return (
    <div className={style.Addcontainer}>
      <input
        type="text"
        value={addItem}
        className={style.inp}
        onChange={(event) => setIteme(event.target.value)}
        placeholder="What need to be done?"
      />
      <button className={style.addbtn} onClick={handleAddItem}>
        Add Task
      </button>
    </div>
  );
};

export default AddTodo;
