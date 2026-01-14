import { useState } from "react";
import "./App.css";
import style from "./App.module.css";
import AddTodo from "./Components/AddTodo/AddTodo";
import Footer from "./Components/Footer/Footer";
import TodoItems from "./Components/TodoItems/TodoItems";
import TodoName from "./Components/ToDoName/TodoName";

function App() {
  const initialItem = [
    "Buy groceries for dinner",
    "Finish the quarterly report",
    "Call mom for her birthday",
    "Reserch new productivity tools for the team meeting next Tuesday",
  ];
  const [ItemName, setItemName] = useState(initialItem);

  const [itamCount, setItemCount] = useState(4);

  const handleNewItem = (newItem) => {
    setItemName([...ItemName, newItem]);
    setItemCount((prev) => prev + 1);
  };

  const handleDelete = (todoItemDelete) => {
    console.log(`this ${todoItemDelete} is deleted`);
    const newDeleteItem = ItemName.filter((item) => item !== todoItemDelete);
    setItemName(newDeleteItem);
    setItemCount((prev) => prev - 1);
  };

  return (
    <div className={style.todoContainer}>
      <TodoName />
      <AddTodo items={handleNewItem} />
      <TodoItems items={ItemName} handleDelete={handleDelete} />
      <Footer counter={itamCount} />
    </div>
  );
}

export default App;
