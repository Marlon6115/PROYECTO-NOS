"use client";

import { useState } from "react";
import axios from "axios";

export const useRegister = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const register = async (usuario) => {
    setLoading(true);
    setError("");

    try {
      const respuesta = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/auth/register`,
        usuario,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (respuesta.status >= 200 && respuesta.status < 300) {
        return respuesta.data;
      }

      throw new Error("El servidor no confirmó el registro");
    } catch (err) {
      const message =
        err.response?.data?.mensaje ||
        err.message ||
        "No se pudo registrar el usuario";

      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
};
