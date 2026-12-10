"use client";
import React from "react";
import styles from "./words.module.scss";
import { ItemWord } from "@/UI/itemWord/itemWord";

const dataWords = [
  { id: 1, palabra: "Música", imagen: "NOS-Spek_d1cdcj" },
  { id: 2, palabra: "Tecnología", imagen: "Z9-Pro_iqiwdg" },
  { id: 3, palabra: "Diseño", imagen: "CJ-7_lp8ett" },
];

export const Words = () => {
  return (
    <div className={styles.columnElements}>
      {dataWords.map((element) => (
        <ItemWord key={element.id} {...element} />
      ))}
      <section id="tech"></section>
    </div>
  );
};
