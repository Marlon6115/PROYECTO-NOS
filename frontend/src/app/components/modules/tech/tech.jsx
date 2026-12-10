"use client";
import React, { useEffect, useRef, useState } from "react";
import generalStyles from "@/generalStyles";
import styles from "./tech.module.scss";
import calidad from "@/assets/calidad-de-sonido.svg";
import cancelacion from "@/assets/cancelacion-de-ruido.svg";
import bateria from "@/assets/bateria.svg";
import resistencia from "@/assets/gota.svg";
import right from "@/assets/flecha-blanca-der.svg";
import left from "@/assets/flecha-blanca-isq.svg";
import rightDisabled from "@/assets/flecha-gris-der.svg";
import leftDisabled from "@/assets/flecha-gris-isq.svg";
import { ImageRender } from "@/UI/Image/image";
import { isMobile } from "react-device-detect";

const products = [
  {
    id: 12312,
  },
  {
    id: 1,
    titulo: "Calidad de sonido",
    descripcion: "Impulsado por innovación y diseño, NOS te sumerge en un sonido puro y equilibrado que se ajusta a tu ambiente.",
    imagen: "Os-Ultra_ylk7v9",
  },
  {
    id: 2,
    titulo: "Cancelación de ruido",
    descripcion: "NOS utiliza un sistema inteligente de cancelación de ruido que analiza tu entorno en tiempo real.",
    imagen: "Z11-Pro-tecnologia_b7l3kb",
  },
  {
    id: 3,
    titulo: "Larga duración de batería",
    descripcion: "Con una batería de larga duración, NOS te acompaña durante todo el día sin interrupciones.",
    imagen: "Pd-Buds_Pro_e8cgp3",
  },
  {
    id: 4,
    titulo: "Resistencia al agua y al sudor",
    descripcion: "Ni la lluvia ni el esfuerzo detienen tu ritmo. NOS está hecho para seguirte en cada paso.",
    imagen: "X1-Pro-tecnologia_ldz5jz",
  },
];

export const Tech = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [dataFetch] = useState(products);
  const [currentData, setCurrentData] = useState({
    isLoading: false,
    data: products[1],
    left: leftDisabled,
    right,
  });
  const refSlider = useRef();
  const containerRef = useRef();
  const handleChangueData = (ind) => {
    setCurrentData({ ...currentData, isLoading: true });
    setTimeout(() => {
      setCurrentData({
        data: dataFetch[ind],
        isLoading: false,
        left: ind <= 1 ? leftDisabled : left,
        right: ind === dataFetch.length - 1 ? rightDisabled : right,
      });
    }, 600);
  };
  const handleChangueNext = () => {
    if (currentIndex === dataFetch.length - 1) return;
    setCurrentIndex(currentIndex + 1);
    handleChangueData(currentIndex + 1);
    refSlider.current.children[currentIndex + 1].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: isMobile ? "nearest" : "end",
    });
  };
  const handleChanguePrev = () => {
    if (currentIndex <= 1) return;

    const ind = Math.max(currentIndex === 1 ? 0 : currentIndex - 2, 0);
    refSlider.current.children[ind].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: isMobile ? "end" : "nearest",
    });
    handleChangueData(currentIndex - 1);
    setCurrentIndex(currentIndex - 1);
  };
  useEffect(() => {
    if (!refSlider.current || isMobile) return;

    const childHeight =
      refSlider.current.children[1]?.offsetHeight || 0;
    refSlider.current.style.height = `${childHeight + 20}px`;
  }, []);
  return (
    <div className={generalStyles.generalContainer}>
      <div className={styles.containerTech}>
        <h1>
          Calidad inigualable, funciones inteligentes, y tecnologías innovadoras
        </h1>
        <section id="tech"></section>
        <div
          className={`${styles.description} ${currentData.isLoading ? styles.textGonnaChangue : ""}`}
        >
          <div className={styles.techResume}>
            <div className={styles.title}>
              <ImageRender propImg={calidad} />

              <h3 className={styles.titleTech}>{currentData?.data?.titulo}</h3>
            </div>
            <div className={styles.resume}>
              <small className={styles.descTech}>
                {currentData?.data?.descripcion}
              </small>
            </div>
          </div>
          <div className={styles.title}>
            <div className="" onClick={handleChanguePrev}>
              <ImageRender
                propImg={currentData.left}
                // modifiers={{ className: generalStyles.icon }}
              />
            </div>
            <div className="" onClick={handleChangueNext}>
              <ImageRender
                propImg={currentData.right}
                // modifiers={{ className: generalStyles.icon }}
              />
            </div>
          </div>
        </div>
        <div ref={containerRef} className={styles.sliderContainer}>
          <div className={styles.slide} ref={refSlider}>
            {dataFetch &&
              dataFetch?.map((tech, index) => (
                <div
                  key={tech.id}
                  className={`${styles.itemSlide} ${currentIndex === index ? styles.active : ""}`}
                >
                  <ImageRender
                    propImg={tech.imagen}
                    modifiers={{
                      className: index === 0 && !isMobile ? styles.hidden : "",
                    }}
                  />
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
