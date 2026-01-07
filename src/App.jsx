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

  const handleNewItem = (newItem) => {
    setItemName([...ItemName, newItem]);
  };

  const handleDelete = (todoItemDelete) => {
    console.log(`this ${todoItemDelete} is deleted`);
    const newDeleteItem = ItemName.filter((item) => item !== todoItemDelete);
    setItemName(newDeleteItem);
  };

  return (
    <div className={style.todoContainer}>
      <TodoName />
      <AddTodo items={handleNewItem} />
      <TodoItems items={ItemName} handleDelete={handleDelete} />
      <Footer />
    </div>
  );
}

export default App;
