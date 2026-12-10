import React, { useState } from "react";
import styles from "../forms.module.scss";
import { InputComponent } from "@/UI/input/input";
import { Btn } from "@/UI/btn/btn";
import { useRegister } from "@/services/useRegister";

export const CardModaRegister = ({ notification }) => {
  const { register, loading } = useRegister();
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validatePassword = (value) => {
    if (!value) return "La contraseña es requerida";
    if (value.length < 6) return "Mínimo 6 caracteres";
    if (!/(?=.*[A-Z])/.test(value)) return "Falta al menos una mayúscula";
    if (!/(?=.*\d)/.test(value)) return "Falta al menos un número";
    return "";
  };

  const handlePasswordChange = (event) => {
    const value = event.target.value;
    setPassword(value);
    setPasswordError(validatePassword(value));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    const error = validatePassword(password);
    if (error) {
      setPasswordError(error);
      return;
    }

    if (password !== repeatPassword) {
      notification({
        message: "Las contraseñas no coinciden",
        type: "error",
      });
      return;
    }

    const formData = new FormData(form);

    const usuario = {
      nombre: formData.get("nombre"),
      apellido: formData.get("apellido"),
      direccion: formData.get("direccion"),
      celular: formData.get("celular"),
      correo: formData.get("correo"),
      password,
    };

    try {
      const respuesta = await register(usuario);

      form.reset();
      setPassword("");
      setRepeatPassword("");
      setPasswordError("");

      notification({
        message: respuesta.mensaje,
        type: "success",
      });
      
    } catch (error) {
      notification({
        message: error.message || "No se pudo registrar el usuario",
        type: "error",
      });
    }
  };

  return (
    <div className={styles.cardModal}>
      <div className={styles.logo}>
        <label>NOS</label>
      </div>
      <h3>Registrarse</h3>

      <form className={styles.itemsForm} onSubmit={handleSubmit} noValidate>
        <InputComponent
          type="text"
          placeholder="Nombre"
          modifiers={{ name: "nombre", required: true, autoComplete: "given-name" }}
        />

        <InputComponent
          type="text"
          placeholder="Apellido"
          modifiers={{ name: "apellido", required: true, autoComplete: "family-name" }}
        />

        <InputComponent
          type="text"
          placeholder="Dirección"
          modifiers={{ name: "direccion", required: true, autoComplete: "street-address" }}
        />

        <InputComponent
          type="tel"
          placeholder="Celular"
          modifiers={{ name: "celular", required: true, autoComplete: "tel" }}
        />

        <InputComponent
          type="email"
          placeholder="Correo"
          modifiers={{ name: "correo", required: true, autoComplete: "email" }}
        />

        <div className={styles.inputGroup}>
          <InputComponent
            type="password"
            placeholder="Contraseña"
            modifiers={{
              name: "password",
              value: password,
              onChange: handlePasswordChange,
              required: true,
              autoComplete: "new-password",
            }}
          />
          <span className={styles.errorMsg}>{passwordError}</span>
        </div>

        <div className={styles.inputGroup}>
          <InputComponent
            type="password"
            placeholder="Repite la contraseña"
            modifiers={{
              name: "repeatPassword",
              value: repeatPassword,
              onChange: (event) => setRepeatPassword(event.target.value),
              required: true,
              autoComplete: "new-password",
            }}
          />
        </div>

        <div className={styles.footerCard}>
          <Btn
            btnColor="black"
            text={loading ? "Cargando..." : "Registrarse"}
            type="submit"
            modifiers={{ disabled: loading }}
          />
        </div>
      </form>
    </div>
  );
};
