"use client";
import React, { useState } from "react";
import styles from "../forms.module.scss";
import { InputComponent } from "@/UI/input/input";
import { Btn } from "@/UI/btn/btn";
import { Toast } from "@/modules/toast/toast";
import { useLogin } from "@/services/useLogin";

export const CardModalLogin = ({ notification }) => {
  const { login, loading } = useLogin();
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const handleCloseToast = () => {
    setToast({ ...toast, show: false });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    try {
      const respuesta = await login(
        formData.get("email"),
        formData.get("password")
      );
      localStorage.setItem("userSessionToken", respuesta.token);
      localStorage.setItem("userProfile", JSON.stringify(respuesta.usuario));

      notification({
        message: respuesta.mensaje,
        type: "success",
      });

      window.location.reload();
    } catch (error) {
      notification({
        message: error.message,
        type: "error",
      });
    }
  };

  return (
    <div className={styles.cardModal}>
      <div className={styles.logo}>
        <label>NOS</label>
      </div>
      <h3>Iniciar sesión</h3>

      <form className={styles.itemsForm} onSubmit={handleSubmit}>
        <InputComponent
          type="email"
          placeholder="Email"
          modifiers={{
            name: "email",
            id: "email",
            required: true,
            autoComplete: "username",
          }}
        />
        <InputComponent
          type="password"
          placeholder="Contraseña"
          modifiers={{
            name: "password",
            id: "password",
            minLength: 6,
            required: true,
            autoComplete: "current-password",
          }}
        />
        <a className={styles.forgotLink}>¿Olvidaste tu contraseña?</a>
        <div className={styles.footerCard}>
          <Btn
            btnColor="black"
            text={loading ? "Iniciando..." : "Iniciar Sesión"}
            type="submit"
          />
        </div>
      </form>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={handleCloseToast}
      />
    </div>
  );
};
