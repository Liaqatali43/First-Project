import React from "react";
import style from "./Footer.module.css";

const Footer = ({ counter }) => {
  return (
    <div className={style.container}>
      <p className={style.footer}>{counter} ITEMS LEFT</p>
    </div>
  );
};

export default Footer;
