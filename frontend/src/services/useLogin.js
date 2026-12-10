"use client";

import { useState } from "react";
import axios from "axios";

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async (correo, password) => {
    setLoading(true);
    setError("");

    try {
      const respuesta = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/auth/login`,
        { correo, password },
      );

      return respuesta.data;
    } catch (err) {
      const message =
        err.response?.data?.mensaje ||
        "Correo o contraseña incorrectos";

      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
};
