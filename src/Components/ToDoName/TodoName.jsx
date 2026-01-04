import React from "react";
import style from "./TodoName.module.css";

const TodoName = () => {
  return (
    <div className={style.container}>
      <h1 className={style.heading}>Simple To-Do</h1>
      <p className={style.msgPara}>Stay organized and get things done</p>
    </div>
  );
};

export default TodoName;
